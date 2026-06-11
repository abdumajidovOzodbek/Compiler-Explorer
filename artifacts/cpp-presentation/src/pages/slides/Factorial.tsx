import CppPlayground from "../../components/CppPlayground";

const CODE = `#include <iostream>
using namespace std;

int faktorial(int n) {
    if (n <= 1) return 1;
    return n * faktorial(n - 1);
}

int main() {
    cout << "5! = " << faktorial(5) << endl;
    return 0;
}`;

export default function Factorial() {
  return (
    <CppPlayground
      label="// AMALIY MISOL — 03"
      title="Hisoblash: Faktorial (rekursiya)"
      fileName="faktorial.cpp"
      slideNo={9}
      initialCode={CODE}
    />
  );
}
