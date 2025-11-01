// 

// extensions/discount/src/Tile.jsx
import React, {useEffect, useState} from "react";
import {
  Tile,
  reactExtension,
  useApi,
} from "@shopify/ui-extensions-react/point-of-sale";

const SmartGridTile = () => {
  const api = useApi();

  const shouldEnable = (subtotal) => Number(subtotal) > 0;

  const initialSubtotal = api.cart.subscribable.initial?.subtotal ?? 0;
  const [enabled, setEnabled] = useState(shouldEnable(initialSubtotal));

  useEffect(() => {
    const unsubscribe = api.cart.subscribable.subscribe((cart) => {
      setEnabled(shouldEnable(cart.subtotal));
    });
    return () => unsubscribe();
  }, [api]);

  return (
    <Tile
      title="Custom Discount"
      subtitle="25% up to $25"
      onPress={() => {
        try {
          api.action.presentModal();
        } catch (err) {
          console.error("Error opening modal:", err);
        }
      }}
      enabled={enabled}
    />
  );
};

export default reactExtension("pos.home.tile.render", () => <SmartGridTile />);
