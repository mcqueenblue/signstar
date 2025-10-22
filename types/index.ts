export interface Star {
  id: string;
  name: string;
  category: 'Sports' | 'Music' | 'E-sports';
  photo: string;
  bio: string;
  price: number;
  isActive: boolean;
  totalEarnings: number;
  totalSignatures: number;
}

export interface SignatureRequest {
  id: string;
  fanId: string;
  fanName: string;
  starId: string;
  starName: string;
  message: string;
  imageUrl?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
  signatureDataUrl?: string;
}

export interface NFTSignature {
  id: string;
  starId: string;
  starName: string;
  starPhoto: string;
  signatureDataUrl: string;
  message: string;
  mintedAt: string;
}

export type UserRole = 'fan' | 'star';
