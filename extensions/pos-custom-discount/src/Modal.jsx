// import {render} from 'preact';

// export default async () => {
//   render(<Extension />, document.body);
// };

// function Extension() {
//   return (
//     <s-page heading='POS modal'>
//       <s-scroll-box>
//         <s-box padding="small">
//           <s-text>Welcome to the preact extension</s-text>
//         </s-box>
//       </s-scroll-box>
//     </s-page>
//   );
// }


// extensions/discount/src/Modal.jsx
import React, {useEffect, useState} from "react";
import {
  ScrollView,
  Button,
  Navigator,
  Screen,
  useApi,
  reactExtension,
} from "@shopify/ui-extensions-react/point-of-sale";

const SmartGridModal = () => {
  const api = useApi();

  // Define the parameters for the promotion. This example uses a discount percentage of 25%
  // for all subtotals less than the discount threshold of $100. A flat discount of $25 will be
  // applied to all cart subtotals greater than $100.
  const discountPercentage = 25;
  const discountThreshold = 100;
  const flatDiscountAmount = Math.round(
    (discountThreshold * discountPercentage) / 100,
  );

  // You can use the initial cart value to set up state.
  // A fallback value of 0 can be used if the cart is empty or not initialized yet.
  const initialSubtotal = api.cart.subscribable.initial?.subtotal || 0;
  const [cartSubtotal, setCartSubtotal] = useState(initialSubtotal);

  // You can subscribe to changes in the cart to mutate state
  useEffect(() => {
    const unsubscribe = api.cart.subscribable.subscribe((cart) => {
      setCartSubtotal(cart.subtotal);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [api]);

  const onButtonPress = (type, title, amount) => {
    // You can apply a discount through the cart API
    api.cart.applyCartDiscount(type, title, amount);

    // You can show a toast to notify the user of something
    api.toast.show("Discount applied");
  };

  return (
    <Navigator>
      <Screen name="Discounts" title="Available Discounts!">
        <ScrollView>
          {Number(cartSubtotal) < discountThreshold ? (
            <Button
              title={`${discountPercentage}% off all items`}
              onPress={() =>
                onButtonPress(
                  "Percentage",
                  `${discountPercentage}% off`,
                  `${discountPercentage}`,
                )
              }
            />
          ) : (
            <Button
              title={`$${flatDiscountAmount} off purchases of $${discountThreshold} or more`}
              onPress={() =>
                onButtonPress(
                  "FixedAmount",
                  `$${flatDiscountAmount} off`,
                  `${flatDiscountAmount}`,
                )
              }
            />
          )}
        </ScrollView>
      </Screen>
    </Navigator>
  );
};

export default reactExtension("pos.home.modal.render", () => <SmartGridModal />);
