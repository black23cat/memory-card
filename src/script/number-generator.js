export default function numberGenerator(numStart, length) {
  const num = [];
  for (let i = numStart; i <= length; i++) {
    num.push(i);
  }
  return num;
}
