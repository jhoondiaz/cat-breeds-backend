// Cat Breed Interfaces
export interface ICatBreed {
  id: string;
  name: string;
  description: string;
  temperament: string;
  origin: string;
  life_span: string;
  weight: {
    imperial: string;
    metric: string;
  };
  adaptability: number;
  affection_level: number;
  child_friendly: number;
  dog_friendly: number;
  energy_level: number;
  grooming: number;
  health_issues: number;
  intelligence: number;
  shedding_level: number;
  social_needs: number;
  stranger_friendly: number;
  vocalisation: number;
  experimental: number;
  hairless: number;
  natural: number;
  rare: number;
  rex: number;
  suppressed_tail: number;
  short_legs: number;
  wikipedia_url?: string;
  hypoallergenic: number;
  reference_image_id?: string;
}

// Cat Image Interfaces
export interface ICatImage {
  id: string;
  url: string;
  breeds: ICatBreed[];
  width: number;
  height: number;
}

// User Interfaces
export interface IUser {
  _id?: string;
  email: string;
  password: string;
  userName: string;
  firstName: string;
  lastName: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserResponse {
  id: string;
  email: string;
  userName: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  email: string;
  password: string;
  userName: string;
  firstName: string;
  lastName: string;
}

export interface IAuthResponse {
  user: IUserResponse;
  token: string;
}

// API Response Interfaces
export interface IApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface IPaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Service Interfaces
export interface ICatBreedsService {
  getAllBreeds(): Promise<ICatBreed[]>;
  getBreedById(breedId: string): Promise<ICatBreed | null>;
  searchBreeds(query: string): Promise<ICatBreed[]>;
}

export interface IImageService {
  getImagesByBreedId(breedId: string, limit?: number): Promise<ICatImage[]>;
}

export interface IUserService {
  login(credentials: ILoginRequest): Promise<IAuthResponse>;
  register(userData: IRegisterRequest): Promise<IAuthResponse>;
  findByEmail(email: string): Promise<IUser | null>;
  findById(id: string): Promise<IUser | null>;
}

// Error Interfaces
export interface ICustomError extends Error {
  statusCode: number;
  isOperational: boolean;
}