export interface Order {
  correlationId: string;
  status:
    | "pending"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "failed";
  createdAt: Date;
  updatedAt: Date;
  cancelledAt?: Date;
  shippedAt?: Date;
  deliveredAt?: Date;
  failedAt?: Date;
  cancelledReason?: string;
  failedReason?: string;
  cancelledBy?: string;
  failedBy?: string;
}
