function getNumberAfterDelay() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(42);
    }, 2000);
  });
}

async function main() {
  console.log("1️⃣ Start main");

  const value = await getNumberAfterDelay();

  console.log("3️⃣ Value received:", value);
}

console.log("0️⃣ Program start");

main();

console.log("2️⃣ Program end");
