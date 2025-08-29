import * as Select from "@radix-ui/react-select";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

const Years = () => {
  return (
    <Select.Root>
      <Select.Trigger className="inline-flex items-center justify-between rounded-md border border-gray-300 bg-accent-100 px-3 py-4 text-sm focus:outline-none font-semibold focus:ring-2 text-primary  focus:ring-blue-500 focus:border-blue-500 w-full">
        <Select.Value placeholder="Year" />
        <Select.Icon>
          <ChevronDownIcon className="h-4 w-4 opacity-50" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="overflow-hidden bg-[#fafafa]  rounded-md shadow-lg border">
          <Select.ScrollUpButton className="flex items-center justify-center h-6 bg-[#fafafa] text-gray-700 cursor-default">
            <ChevronUpIcon className="h-4 w-4" />
          </Select.ScrollUpButton>
          <Select.Viewport className="p-1">
            <Select.Item
              value="2024"
              className="relative flex items-center px-8 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none select-none"
            >
              <Select.ItemText>2024</Select.ItemText>
            </Select.Item>
            <Select.Item
              value="2025"
              className="relative flex items-center px-8 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none select-none"
            >
              <Select.ItemText>2025</Select.ItemText>
            </Select.Item>
          </Select.Viewport>
          <Select.ScrollDownButton className="flex items-center justify-center h-6 bg-white text-gray-700 cursor-default">
            <ChevronDownIcon className="h-4 w-4" />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
};

export default Years;
