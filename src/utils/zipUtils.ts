/**
 * Pure TypeScript zero-dependency PKZIP Store archive creator.
 * Generates uncompressed (STORE method) ZIP archive Blobs for browser download.
 */
export interface ZipFileEntry {
  filename: string;
  content: string | Uint8Array;
}

// CRC-32 Lookup Table Generator
const crc32Table: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c;
  }
  return table;
})();

function calculateCrc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc = (crc >>> 8) ^ crc32Table[(crc ^ data[i]) & 0xff];
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function createZipArchive(files: ZipFileEntry[]): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const centralDirectoryEntries: Uint8Array[] = [];
  let currentOffset = 0;

  for (const file of files) {
    const fileBytes =
      typeof file.content === 'string' ? encoder.encode(file.content) : file.content;
    const nameBytes = encoder.encode(file.filename);
    const crc = calculateCrc32(fileBytes);
    const size = fileBytes.length;

    // Local Header (30 bytes + filename length)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const view = new DataView(localHeader.buffer);
    view.setUint32(0, 0x04034b50, true); // Local header signature
    view.setUint16(4, 0x000a, true); // Version needed (1.0)
    view.setUint16(6, 0x0800, true); // General purpose flag (Bit 11 set: UTF-8 filename encoding)
    view.setUint16(8, 0x0000, true); // Compression method (0 = Store)
    view.setUint16(10, 0x0000, true); // Mod time
    view.setUint16(12, 0x0000, true); // Mod date
    view.setUint32(14, crc, true); // CRC-32
    view.setUint32(18, size, true); // Compressed size
    view.setUint32(22, size, true); // Uncompressed size
    view.setUint16(26, nameBytes.length, true); // Filename length
    view.setUint16(28, 0, true); // Extra field length
    localHeader.set(nameBytes, 30);

    chunks.push(localHeader);
    chunks.push(fileBytes);

    // Central Directory Header (46 bytes + filename length)
    const cdHeader = new Uint8Array(46 + nameBytes.length);
    const cdView = new DataView(cdHeader.buffer);
    cdView.setUint32(0, 0x02014b50, true); // Central dir signature
    cdView.setUint16(4, 0x0014, true); // Version made by (2.0)
    cdView.setUint16(6, 0x000a, true); // Version needed (1.0)
    cdView.setUint16(8, 0x0800, true); // General purpose flag (Bit 11 set: UTF-8 filename encoding)
    cdView.setUint16(10, 0x0000, true); // Compression method (0 = Store)
    cdView.setUint16(12, 0x0000, true); // Mod time
    cdView.setUint16(14, 0x0000, true); // Mod date
    cdView.setUint32(16, crc, true); // CRC-32
    cdView.setUint32(20, size, true); // Compressed size
    cdView.setUint32(24, size, true); // Uncompressed size
    cdView.setUint16(28, nameBytes.length, true); // Filename length
    cdView.setUint16(30, 0, true); // Extra field length
    cdView.setUint16(32, 0, true); // Comment length
    cdView.setUint16(34, 0, true); // Disk start
    cdView.setUint16(36, 0, true); // Internal attributes
    cdView.setUint32(38, 0, true); // External attributes
    cdView.setUint32(42, currentOffset, true); // Offset of local header
    cdHeader.set(nameBytes, 46);

    centralDirectoryEntries.push(cdHeader);
    currentOffset += localHeader.length + fileBytes.length;
  }

  const cdOffset = currentOffset;
  let cdSize = 0;
  for (const cd of centralDirectoryEntries) {
    chunks.push(cd);
    cdSize += cd.length;
  }

  // End of Central Directory Record (22 bytes)
  const eocd = new Uint8Array(22);
  const eocdView = new DataView(eocd.buffer);
  eocdView.setUint32(0, 0x06054b50, true); // EOCD signature
  eocdView.setUint16(4, 0, true); // Disk number
  eocdView.setUint16(6, 0, true); // Start disk
  eocdView.setUint16(8, files.length, true); // Entries on disk
  eocdView.setUint16(10, files.length, true); // Total entries
  eocdView.setUint32(12, cdSize, true); // Size of CD
  eocdView.setUint32(16, cdOffset, true); // Offset of CD
  eocdView.setUint16(20, 0, true); // Comment length

  chunks.push(eocd);

  return new Blob(chunks as any[], { type: 'application/zip' });
}
