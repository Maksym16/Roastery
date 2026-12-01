"use client";

import { MouseEventHandler } from "react";
import usePreviewModal from "@/hooks/use-preview-modal";
import useCart from "@/hooks/use-cart";
import Modal from "@/components/ui/Modal";
import Gallery from "@/components/gallery";
import Info from "@/components/info";

/** Quick-view modal (opened from any ProductCard). */
export default function PreviewModal() {
  const previewModal = usePreviewModal();
  const product = usePreviewModal((state) => state.data);
  const cart = useCart();

  const onAddToCart: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    if (product) cart.addItem(product);
    previewModal.onClose();
  };

  return (
    <Modal open={previewModal.isOpen && !!product} onClose={previewModal.onClose} title={product ? `Quick view: ${product.name}` : "Quick view"}>
      {product && (
        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-12 sm:gap-8">
          <div className="sm:col-span-5">
            <Gallery images={product.images} alt={`${product.name} coffee bag`} />
          </div>
          <div className="sm:col-span-7 sm:pr-8 sm:pt-4">
            <Info data={product} onClick={onAddToCart} headingLevel="h2" compact />
          </div>
        </div>
      )}
    </Modal>
  );
}
