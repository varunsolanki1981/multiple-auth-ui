export enum AuthProvider {
  local = 'local',
  google = 'google',
  github = 'github',
  facebook = 'facebook',
  okta = 'okta',
  provider = 'provider'
}

export interface UserProfile {
  id: number,
  email: string,
  firstname: string,
  lastname: string
}
