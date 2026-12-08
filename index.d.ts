/**
 * Kontrakt mellan rimfrost-portal-handlaggare och mikrofrontendar: props som portalen
 * skickar och eventet task-done som mikrofrontendar skickar tillbaka.
 * En ny eller ändrad prop eller eventfält kräver först en ny version av kontraktet (se README).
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

/**
 * `detail` i eventet `task-done` som en mikrofrontend skickar på `window` när uppgiften är klar:
 * `window.dispatchEvent(new CustomEvent<TaskDoneDetail>("task-done", { detail }))`
 */
export interface TaskDoneDetail {
  /** Handläggningens id. Portalen tar bort uppgifterna för handläggningen ur listan. */
  handlaggningId: string;
  /** Text i portalens bekräftelse. Utan den visar portalen en standardtext. */
  message?: string;
}
