/**
 * Kontrakt för de props som rimfrost-portal-handlaggare skickar till mikrofrontendar.
 * En ny eller ändrad prop kräver först en ny version av kontraktet (se README).
 */

/** Props till en uppgifts mikrofrontend. */
export interface PortalTaskProps {
  /** Handläggningens id. */
  handlaggningId: string;
  /**
   * Authorization-headerns värde för den inloggade handläggaren, att skicka
   * vidare till mikrofrontendens BFF. Skickas bara om komponenten deklarerar propen.
   */
  authorization?: string | null;
}

/** Props till en processvy. */
export interface PortalProcessProps {
  /** Handläggningens id. */
  handlaggningId?: string | null;
  /** Aktivitetens id. */
  aktivitetId?: string | null;
  /**
   * Authorization-headerns värde för den inloggade handläggaren, att skicka
   * vidare till mikrofrontendens BFF. Skickas bara om komponenten deklarerar propen.
   */
  authorization?: string | null;
}
