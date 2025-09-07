import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Role } from './role.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    private jwtService: JwtService,
  ) {}

  async register(nombre: string, email: string, password: string, roles: string[]): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const userRoles = await this.roleRepository.find({
      where: roles.map(name => ({ name })),
    });
    const user = this.userRepository.create({ nombre, email, password: hashedPassword, roles: userRoles });
    return this.userRepository.save(user);
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findOne({ where: { email }, relations: ['roles'] });
    if (user && await bcrypt.compare(password, user.password)) {
      return user;
    }
    return null;
  }

  async login(email: string, password: string): Promise<{ access_token: string } | null> {
    const user = await this.validateUser(email, password);
    if (!user) return null;
    const payload = { email: user.email, sub: user.id, roles: user.roles.map(r => r.name) };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
