// Điều phối ContentPage: chỉ kết nối hook và giao diện.
import { useContent } from "../../hooks/management/useContent.js";
import { ContentView } from "../../components/management/content/ContentView.jsx";
export default function ContentPage() {
  const model = useContent();
  return <ContentView {...model} />;
}
