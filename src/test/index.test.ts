// Tests unitaires pour l'autocorrection du TP3

import { capitalize, formatUserData, formatUsers } from '../index';
import { User, FormattedUser } from '../types';

describe('TP3 - Normaliser et enrichir des données', () => {

  describe('capitalize()', () => {
    test('doit mettre en majuscule la première lettre d\'une chaîne en minuscules', () => {
      expect(capitalize('alice')).toBe('Alice');
      expect(capitalize('martin')).toBe('Martin');
    });

    test('doit normaliser une chaîne entièrement en majuscules', () => {
      expect(capitalize('MARTIN')).toBe('Martin');
      expect(capitalize('DURAND')).toBe('Durand');
    });

    test('doit normaliser une chaîne avec casse mixte', () => {
      expect(capitalize('aLiCe')).toBe('Alice');
      expect(capitalize('mArTiN')).toBe('Martin');
    });

    test('doit gérer une chaîne d\'un seul caractère', () => {
      expect(capitalize('a')).toBe('A');
      expect(capitalize('Z')).toBe('Z');
    });

    test('doit retourner une chaîne vide si l\'entrée est vide', () => {
      expect(capitalize('')).toBe('');
    });
  });

  describe('formatUserData()', () => {
    test('doit formater correctement un utilisateur admin', () => {
      const user: User = {
        firstName: 'alice',
        lastName: 'MARTIN',
        role: 'admin',
        email: 'Alice@example.com'
      };

      const result = formatUserData(user);

      expect(result).toEqual({
        fullName: 'Alice Martin',
        email: 'alice@example.com',
        isAdmin: true
      });
    });

    test('doit formater correctement un utilisateur non-admin (editor)', () => {
      const user: User = {
        firstName: 'bob',
        lastName: 'durand',
        role: 'editor',
        email: 'BoB@Example.com'
      };

      const result = formatUserData(user);

      expect(result).toEqual({
        fullName: 'Bob Durand',
        email: 'bob@example.com',
        isAdmin: false
      });
    });

    test('doit formater correctement un utilisateur viewer', () => {
      const user: User = {
        firstName: 'carla',
        lastName: 'MOREAU',
        role: 'viewer',
        email: 'carla@example.com'
      };

      const result = formatUserData(user);

      expect(result).toEqual({
        fullName: 'Carla Moreau',
        email: 'carla@example.com',
        isAdmin: false
      });
    });

    test('doit normaliser correctement les emails avec des majuscules', () => {
      const user: User = {
        firstName: 'test',
        lastName: 'user',
        role: 'viewer',
        email: 'TeSt@EXAMPLE.COM'
      };

      const result = formatUserData(user);

      expect(result.email).toBe('test@example.com');
    });

    test('doit créer un fullName correctement capitalisé', () => {
      const user: User = {
        firstName: 'JEAN',
        lastName: 'dupont',
        role: 'viewer',
        email: 'jean@example.com'
      };

      const result = formatUserData(user);

      expect(result.fullName).toBe('Jean Dupont');
    });

    test('doit identifier uniquement "admin" comme isAdmin true', () => {
      const adminUser: User = {
        firstName: 'admin',
        lastName: 'user',
        role: 'admin',
        email: 'admin@example.com'
      };

      const editorUser: User = {
        firstName: 'editor',
        lastName: 'user',
        role: 'editor',
        email: 'editor@example.com'
      };

      const moderatorUser: User = {
        firstName: 'moderator',
        lastName: 'user',
        role: 'moderator',
        email: 'moderator@example.com'
      };

      expect(formatUserData(adminUser).isAdmin).toBe(true);
      expect(formatUserData(editorUser).isAdmin).toBe(false);
      expect(formatUserData(moderatorUser).isAdmin).toBe(false);
    });
  });

  describe('formatUsers()', () => {
    test('doit formater un tableau de plusieurs utilisateurs', () => {
      const users: User[] = [
        { firstName: 'alice', lastName: 'MARTIN', role: 'admin', email: 'Alice@example.com' },
        { firstName: 'bob', lastName: 'durand', role: 'editor', email: 'BoB@Example.com' },
        { firstName: 'carla', lastName: 'MOREAU', role: 'viewer', email: 'carla@example.com' }
      ];

      const result = formatUsers(users);

      expect(result).toHaveLength(3);
      expect(result[0]).toEqual({
        fullName: 'Alice Martin',
        email: 'alice@example.com',
        isAdmin: true
      });
      expect(result[1]).toEqual({
        fullName: 'Bob Durand',
        email: 'bob@example.com',
        isAdmin: false
      });
      expect(result[2]).toEqual({
        fullName: 'Carla Moreau',
        email: 'carla@example.com',
        isAdmin: false
      });
    });

    test('doit retourner un tableau vide si l\'entrée est vide', () => {
      const users: User[] = [];
      const result = formatUsers(users);

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    test('doit utiliser map() pour transformer le tableau', () => {
      const users: User[] = [
        { firstName: 'test', lastName: 'one', role: 'admin', email: 'test1@example.com' },
        { firstName: 'test', lastName: 'two', role: 'viewer', email: 'test2@example.com' }
      ];

      const result = formatUsers(users);

      // Vérifie que chaque élément a été transformé
      expect(result).toHaveLength(users.length);
      result.forEach((formattedUser) => {
        expect(formattedUser).toHaveProperty('fullName');
        expect(formattedUser).toHaveProperty('email');
        expect(formattedUser).toHaveProperty('isAdmin');
        expect(formattedUser).not.toHaveProperty('firstName');
        expect(formattedUser).not.toHaveProperty('lastName');
        expect(formattedUser).not.toHaveProperty('role');
      });
    });
  });

  describe('Integration - Cas d\'usage réel', () => {
    test('doit transformer correctement les données d\'exemple du README', () => {
      const inputUsers: User[] = [
        { firstName: 'alice', lastName: 'MARTIN', role: 'admin', email: 'Alice@example.com' },
        { firstName: 'bob', lastName: 'durand', role: 'editor', email: 'BoB@Example.com' },
        { firstName: 'carla', lastName: 'MOREAU', role: 'viewer', email: 'carla@example.com' }
      ];

      const expectedOutput: FormattedUser[] = [
        { fullName: 'Alice Martin', email: 'alice@example.com', isAdmin: true },
        { fullName: 'Bob Durand', email: 'bob@example.com', isAdmin: false },
        { fullName: 'Carla Moreau', email: 'carla@example.com', isAdmin: false }
      ];

      const result = formatUsers(inputUsers);

      expect(result).toEqual(expectedOutput);
    });
  });
});
