import CppPlayground from "../../components/CppPlayground";

const CODE = `#include <iostream>
#define PI 3.14159
using namespace std;

int main() {
    double r = 5;
    cout << "Yuza: " << PI * r * r << endl;
    return 0;
}`;

export default function Preprocessor() {
  return (
    <CppPlayground
      label="// AMALIY MISOL — 02"
      title="Preprotsessor: #include va #define"
      fileName="doira.cpp"
      slideNo={5}
      initialCode={CODE}
    />
  );
}
