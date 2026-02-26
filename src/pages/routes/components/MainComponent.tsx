import Home from "../../Home/Home";
import SaleReceivable from "../../SaleReceivable/SaleReceivable";

interface MainComponentProps {
  selectedItem: string;
}

const MainComponent: React.FC<MainComponentProps> = ({ selectedItem }) => {
  const renderContent = () => {
    switch (selectedItem) {
      case "Home":
        return <Home />;

      case "sale-receivable":
        return <SaleReceivable />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-screen flex ct-docs-disable-sidebar-content overflow-x-hidden">
      <div className="flex flex-col items-center w-full p-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default MainComponent;
