// src/types.ts (o simplemente dentro de los componentes)

// Tipo para el evento de cambio en campos de texto (email, password)
export type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;

// Tipo para el evento de cambio en el checkbox
export type CheckboxChangeEvent = React.ChangeEvent<HTMLInputElement>;

// Tipo para el evento de envío del formulario
export type FormSubmitEvent = React.FormEvent<HTMLFormElement>;