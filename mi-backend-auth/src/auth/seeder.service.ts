import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Role } from './role.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeederService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}

  async onApplicationBootstrap() {
    let adminRole = await this.roleRepository.findOne({ where: { name: 'admin' } });
    if (!adminRole) {
      adminRole = this.roleRepository.create({ name: 'admin' });
      await this.roleRepository.save(adminRole);
    }

    let editorRole = await this.roleRepository.findOne({ where: { name: 'editor' } });
    if (!editorRole) {
      editorRole = this.roleRepository.create({ name: 'editor' });
      await this.roleRepository.save(editorRole);
    }

    let adminUser = await this.userRepository.findOne({ where: { email: 'admin@admin.com' }, relations: ['roles'] });
    if (!adminUser) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      adminUser = this.userRepository.create({
        nombre: 'Admin',
        email: 'admin@admin.com',
        password: hashedPassword,
        roles: [adminRole, editorRole], // Asigna ambos roles
      });
      await this.userRepository.save(adminUser);
      console.log('Usuario admin con roles admin y editor creado');
    }
  }
}
