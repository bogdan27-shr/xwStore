export const req = async (url) => {
  const data = await fetch(url);
  return data.json();
}
