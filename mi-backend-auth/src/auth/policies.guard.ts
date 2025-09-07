import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AbilityFactory } from './ability.factory';
import { JwtAuthGuard } from './jwt-auth.guard';

@Injectable()
export class PoliciesGuard extends JwtAuthGuard implements CanActivate {
  constructor(private reflector: Reflector, private abilityFactory: AbilityFactory) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    await super.canActivate(context);
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const ability = this.abilityFactory.createForUser(user);
    request.ability = ability;
    return true;
  }
}
