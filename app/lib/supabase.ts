// Mode simulation temporaire sans base de données
export const supabase = {
  from: (table: string) => ({
    insert: async (data: any[]) => {
      console.log("Données simulées enregistrées :", data);
      return { error: null };
    },
  }),
};