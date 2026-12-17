# Brancher les formulaires sur Supabase

Sans Supabase, le site fonctionne déjà : chaque formulaire ouvre WhatsApp avec la demande rédigée.
Avec Supabase, les demandes sont enregistrées dans une base de données, l'équipe reçoit un e-mail, et l'espace administrateur (`/admin/`) affiche toutes les demandes.

Comptez environ 20 minutes. Supabase et Resend ont une offre gratuite.

## 1. Créer le projet Supabase

1. Créez un compte sur [supabase.com](https://supabase.com), puis un nouveau projet.
2. Ouvrez **SQL Editor > New query**, collez le contenu de [`supabase/schema.sql`](../supabase/schema.sql), puis cliquez sur **Run**.
3. Ouvrez **Project Settings > API** (ou **API Keys**) et notez :
   - l'**URL du projet** (par exemple `https://abcd1234.supabase.co`) ;
   - la **clé publique** : `anon public` ou `publishable` (elle commence par `eyJ` ou par `sb_publishable_`).

   N'utilisez jamais la clé `service_role` ou `secret` dans le site.

## 2. Créer le compte administrateur

1. Ouvrez **Authentication > Users > Add user > Create new user**. Saisissez votre e-mail et un mot de passe solide. Cochez **Auto Confirm User**.
2. Dans **SQL Editor**, exécutez (avec votre adresse) :

   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'votre-adresse@exemple.com';
   ```

3. Conseillé : dans **Authentication > Sign In / Providers**, désactivez **Allow new users to sign up**. Seuls les comptes que vous créez pourront alors se connecter.

## 3. Donner les clés au site

Dans GitHub, ouvrez le dépôt, puis **Settings > Secrets and variables > Actions > onglet Variables > New repository variable**. Ajoutez :

| Nom | Valeur |
| --- | --- |
| `PUBLIC_SUPABASE_URL` | l'URL du projet |
| `PUBLIC_SUPABASE_ANON_KEY` | la clé publique |

Puis relancez le déploiement : **Actions > Déployer le site > Run workflow**. Les formulaires enregistrent alors les demandes dans la table `demandes`, et l'espace administrateur demande une connexion.

## 4. Recevoir un e-mail à chaque demande

1. Créez un compte sur [resend.com](https://resend.com) et une clé API (**API Keys > Create API Key**).
   Sans domaine vérifié, Resend envoie seulement vers l'adresse de votre compte Resend. Pour écrire depuis votre propre adresse, vérifiez votre domaine dans **Domains**.
2. Dans Supabase, ouvrez **Edge Functions > Secrets** et ajoutez :

   | Nom | Valeur |
   | --- | --- |
   | `RESEND_API_KEY` | la clé Resend |
   | `NOTIFY_EMAIL` | l'adresse qui reçoit les demandes (plusieurs adresses : séparez-les par des virgules) |
   | `WEBHOOK_SECRET` | un mot de passe long et aléatoire, que vous inventez |
   | `NOTIFY_FROM` | facultatif, par exemple `VEA <contact@votre-domaine.com>` (domaine vérifié dans Resend) |

3. Créez la fonction **notify-demande** :
   - avec l'éditeur de Supabase : **Edge Functions > Deploy a new function > Via Editor**, nommez-la `notify-demande`, collez le contenu de [`supabase/functions/notify-demande/index.ts`](../supabase/functions/notify-demande/index.ts), puis déployez. Dans les réglages de la fonction, désactivez **Verify JWT** ;
   - ou avec la ligne de commande : `supabase functions deploy notify-demande --no-verify-jwt`.
4. Ouvrez **Database > Webhooks > Create a new hook** :
   - table : `demandes`, événement : **Insert** ;
   - type : **Supabase Edge Functions**, fonction : `notify-demande`, méthode : `POST` ;
   - en-tête HTTP : ajoutez `x-webhook-secret` avec la valeur de `WEBHOOK_SECRET`.
5. Envoyez une demande de test depuis le site. L'e-mail arrive en quelques secondes. En cas de problème, consultez **Edge Functions > notify-demande > Logs**.

## Utiliser l'espace administrateur

Ouvrez `https://commercialvoomstore-beep.github.io/Voomenglishacademy/admin/` et connectez-vous avec le compte de l'étape 2.
Vous pouvez filtrer par type (inscriptions, cours à domicile, entreprises, messages, tests de niveau), rechercher, changer le statut (nouveau, en cours, traité), répondre sur WhatsApp en un clic et exporter la liste au format CSV.

## Sécurité

- La clé publique peut être visible dans le site : les règles RLS de `schema.sql` permettent au public d'ajouter une demande, mais pas de lire ni de modifier les demandes.
- Seuls les comptes de la table `admins` peuvent lire les demandes et changer leur statut.
- Les clés secrètes (`service_role`, Resend, `WEBHOOK_SECRET`) restent dans Supabase. Ne les mettez jamais dans le dépôt.
