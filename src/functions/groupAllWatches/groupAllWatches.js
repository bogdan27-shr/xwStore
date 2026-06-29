export function groupAllWatches (products) {
  const allWatches = products.filter((el) => {
    return (
      el.category === `mens-watches` ||
      el.category === `womens-watches`
    );
  });

  return allWatches;
}