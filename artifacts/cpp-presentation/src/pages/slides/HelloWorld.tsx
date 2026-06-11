import CppPlayground from "../../components/CppPlayground";

const CODE = `#include <iostream>
using namespace std;

int main() {
    cout << "Salom, Dunyo!" << endl;
    return 0;
}`;

export default function HelloWorld() {
  return (
    <CppPlayground
      label="// AMALIY MISOL — 01"
      title="Birinchi dastur: Salom, Dunyo!"
      fileName="salom.cpp"
      slideNo={4}
      initialCode={CODE}
    />
  );
}
