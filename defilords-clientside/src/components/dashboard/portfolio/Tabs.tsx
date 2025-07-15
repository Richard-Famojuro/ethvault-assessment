const Tabs = ({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}) => (
  <div className="flex gap-4 mb-6 border-b border-gray-800">
    {tabs.map((tab) => (
      <button
        key={tab}
        onClick={() => onTabChange(tab)}
        className={`pb-2 text-sm font-medium cursor-pointer ${
          activeTab === tab
            ? 'border-b-2 border-[var(--primary)]'
            : 'text-[var(--grey)] hover:text-white'
        }`}
      >
        {tab}
      </button>
    ))}
  </div>
);

export default Tabs;
