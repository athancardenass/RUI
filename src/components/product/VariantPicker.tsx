import type { Product, ProductVariant } from '../../types/catalog.ts';
import { availabilityOf, priceOf } from '../../lib/catalog.ts';
import { formatPrice } from '../../lib/format.ts';

interface Props {
  product: Product;
  selected: ProductVariant;
  onSelect: (id: string) => void;
}

export function VariantPicker({ product, selected, onSelect }: Props) {
  const variants = product.variants ?? [];
  const prices = new Set(variants.map((v) => priceOf(product, v)));
  const label = product.variantLabel ?? 'Option';

  return (
    <fieldset>
      <legend className="font-semibold">
        {label}: <span className="font-normal text-ink-2">{selected.name}</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {variants.map((v) => {
          const checked = v.id === selected.id;
          const soldOut = availabilityOf(product, v) === 'sold-out';
          return (
            // .chip inks itself when its radio is checked and rings itself when the radio has focus.
            <label
              key={v.id}
              className={`chip relative cursor-pointer ${!checked && soldOut ? 'border border-dashed border-ink-2 bg-transparent shadow-none hover:border-ink' : ''}`}
            >
              <input type="radio" name={`${product.slug}-variant`} value={v.id} checked={checked} onChange={() => onSelect(v.id)} className="sr-only" />
              {v.swatch && <span aria-hidden="true" className={`size-3.5 rounded-full ring-2 ring-ivory inset-ring inset-ring-ink/20 tone-${v.swatch}`} />}
              <span>{v.name}</span>
              {prices.size > 1 && <span className={`num font-normal ${checked ? '' : 'text-ink-2'}`}>{formatPrice(priceOf(product, v))}</span>}
              {soldOut && <span className="font-normal">sold out</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
