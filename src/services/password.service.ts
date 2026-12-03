import bcrypt from 'bcryptjs';

class PasswordService {
  private SALT: number = 10;

  async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, this.SALT);
  }

  async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }
}

export const passwordService = new PasswordService();
