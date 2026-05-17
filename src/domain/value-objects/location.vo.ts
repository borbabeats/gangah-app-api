export class Location {
  constructor(
    public readonly latitude: number,
    public readonly longitude: number,
    public readonly address: string,
    public readonly locationName: string,
  ) {
    this.validate();
  }

  private validate(): void {
    if (this.latitude < -90 || this.latitude > 90) {
      throw new Error('Invalid latitude');
    }
    if (this.longitude < -180 || this.longitude > 180) {
      throw new Error('Invalid longitude');
    }
    if (!this.address || this.address.trim().length === 0) {
      throw new Error('Address is required');
    }
    if (!this.locationName || this.locationName.trim().length === 0) {
      throw new Error('Location name is required');
    }
  }

  equals(other: Location): boolean {
    return (
      this.latitude === other.latitude &&
      this.longitude === other.longitude &&
      this.address === other.address &&
      this.locationName === other.locationName
    );
  }
}
