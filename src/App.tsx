import { Scroll, Sheet } from "@silk-hq/components";
import React, { Suspense } from "react";
const SomeComponent = React.lazy(() =>
  import("./some-component").then((mod) => ({ default: mod.SomeComponent }))
);

function App() {
  return (
    <Sheet.Root
      license="commercial"
      style={{
        height: "100%",
      }}
    >
      <Sheet.Trigger asChild>
        <button>Press me</button>
      </Sheet.Trigger>
      <Sheet.View>
        <Sheet.Content asChild>
          <Scroll.Root asChild>
            <Scroll.View
              style={{
                height: "83%",
                width: "762px",
                backgroundColor: "lightblue",
              }}
            >
              <Scroll.Content asChild>
                <Suspense fallback={<div>Loading...</div>}>
                  <div style={{ display: "grid" }}>
                    <p>Some content</p>
                    <SomeComponent />
                    <input placeholder="input" />
                    <button>Submit</button>
                  </div>
                </Suspense>
              </Scroll.Content>
            </Scroll.View>
          </Scroll.Root>
        </Sheet.Content>
      </Sheet.View>
    </Sheet.Root>
  );
}

export default App;
