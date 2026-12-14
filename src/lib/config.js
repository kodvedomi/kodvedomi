// Připojení k Supabase (projekt Kod Vedomi, organizace KOD-VEDOMI).
// Publishable (veřejný) klíč sem patří – data chrání pravidla RLS v databázi.
export const SUPABASE = {
  url: 'https://elhsbhpzxotlqfmpforc.supabase.co',
  key: 'sb_publishable_PlzHpH-jBMFoSHVTH0sg_g_4ZXZVKHG'
};

// Odesílání formulářů na e-mail Sonii přes Web3Forms (web3forms.com).
// Klíč je veřejný (smí být v kódu) – určuje, na jaký e-mail zprávy chodí.
export const FORMS_KEY = '3c73dc95-79c4-4087-a077-cda7e695ae66';

// Platba kartou přes Stripe (serverové funkce v supabase/functions).
// false = objednávky chodí jen e-mailem. Pro vyzkoušení stačí otevřít web s ?platby-test
// (zapne platby jen v tomto prohlížeči, ostatní návštěvníci nic nepoznají).
export const CARD_PAYMENTS = false;
export const FUNCTIONS = `${SUPABASE.url}/functions/v1`;
