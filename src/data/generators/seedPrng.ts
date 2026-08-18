/**
 * Seeded Pseudo-Random Number Generator (PRNG) & Telco Domain Data Generators
 * Guarantees 100% deterministic, reproducible mock data for all 150 process journeys.
 */

export class SeededPRNG {
  private seed: number;

  constructor(seedString: string) {
    let hash = 0;
    for (let i = 0; i < seedString.length; i++) {
      hash = (hash << 5) - hash + seedString.charCodeAt(i);
      hash |= 0;
    }
    this.seed = Math.abs(hash) || 123456789;
  }

  next(): number {
    this.seed = (this.seed * 1664525 + 1013904223) % 4294967296;
    return this.seed / 4294967296;
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  choice<T>(arr: T[]): T {
    return arr[this.nextInt(0, arr.length - 1)];
  }

  pad(num: number, width: number): string {
    return String(num).padStart(width, '0');
  }

  msisdn(): string {
    return `+1415555${this.pad(this.nextInt(1000, 9999), 4)}`;
  }

  imsi(): string {
    return `310260${this.pad(this.nextInt(10000000, 99999999), 9)}`;
  }

  imei(): string {
    return `86420104${this.pad(this.nextInt(1000000, 9999999), 7)}`;
  }

  ipAddress(): string {
    return `10.${this.nextInt(10, 250)}.${this.nextInt(1, 254)}.${this.nextInt(1, 254)}`;
  }

  nodeId(): string {
    const region = this.choice(['EAST', 'WEST', 'NORTH', 'SOUTH', 'CENTRAL']);
    return `gNodeB-${region}-${this.nextInt(100, 999)}`;
  }

  timestamp(dayOffset: number = 0): string {
    const base = new Date('2026-07-28T08:00:00Z').getTime();
    const offsetMs = (dayOffset * 86400 + this.nextInt(0, 86400)) * 1000;
    return new Date(base - offsetMs).toISOString();
  }
}
