import { Suspense } from "react";
import { JobsView } from "./jobs-view";
export default function Page() {
  return (
    <Suspense>
      <JobsView />
    </Suspense>
  );
}
