type Listener = (country: string) => void;

let selected: string | null = null;
const listeners = new Set<Listener>();

export function setLedgerCountry(country: string) {
  selected = country;
  listeners.forEach((listener) => listener(country));
}

export function getLedgerCountry() {
  return selected;
}

export function subscribeLedgerCountry(listener: Listener) {
  listeners.add(listener);
  if (selected) listener(selected);
  return () => {
    listeners.delete(listener);
  };
}
