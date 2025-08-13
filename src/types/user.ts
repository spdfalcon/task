export interface ApiUserName {
  first: string;
  last: string;
}

export interface ApiUserPicture {
  thumbnail: string;
  medium: string;
}

export interface ApiUser {
  name: ApiUserName;
  email: string;
  phone: string;
  picture: ApiUserPicture;
}

export interface AuthUser {
  fullName: string;
  email: string;
  avatarUrl?: string;
} 