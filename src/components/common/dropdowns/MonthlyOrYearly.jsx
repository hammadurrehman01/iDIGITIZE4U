import * as Select from "@radix-ui/react-select";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import Image from "next/image";

const MonthlyOrYearly = ({ setStatementCalender }) => {
  return (
    <Select.Root onValueChange={(e) => setStatementCalender(e)}>
      <Select.Trigger className="flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-accent-100 px-6 py-4 text-sm focus:outline-none font-semibold focus:ring-2 text-primary focus:ring-blue-500 focus:border-blue-500 w-full">
        <Image
          src="/user-dashboard/calendar-check-fill.svg"
          alt="icon"
          height={20}
          width={20}
        />
        <Select.Value placeholder="Monthly" />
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
              value="Monthly"
              className="relative flex items-center px-8 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none select-none"
            >
              <Select.ItemText>Monthly</Select.ItemText>
            </Select.Item>

            <Select.Item
              value="Yearly"
              className="relative flex items-center px-8 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none select-none"
            >
              <Select.ItemText>Yearly</Select.ItemText>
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

export default MonthlyOrYearly;
