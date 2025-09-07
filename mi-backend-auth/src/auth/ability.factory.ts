import { Injectable } from '@nestjs/common';
import { Ability, AbilityBuilder, AbilityClass, ExtractSubjectType } from '@casl/ability';

export type Actions = 'manage' | 'create' | 'read' | 'update' | 'delete';
export type Subjects = 'Tour' | 'all';

export type AppAbility = Ability<[Actions, Subjects]>;

@Injectable()
export class AbilityFactory {
  createForUser(user: { roles: string[] }) {
    const { can, build } = new AbilityBuilder<Ability<[Actions, Subjects]>>(Ability as AbilityClass<AppAbility>);
    if (user.roles.includes('admin')) {
      can('manage', 'all');
    } else if (user.roles.includes('editor')) {
      can('create', 'Tour');
      can('read', 'Tour');
      can('update', 'Tour');
    }
    return build({ detectSubjectType: item => item });
  }
}
