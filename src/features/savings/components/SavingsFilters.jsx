import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function SavingsFilters({ status, type, onStatusChange, onTypeChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Select value={status} onValueChange={onStatusChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="ALL">All Statuses</SelectItem>

          <SelectItem value="ACTIVE">Active</SelectItem>
          <SelectItem value="COMPLETED">Completed</SelectItem>

          <SelectItem value="PAUSED">Paused</SelectItem>

          <SelectItem value="FROZEN">Frozen</SelectItem>

          <SelectItem value="CANCELLED">Cancelled</SelectItem>
        </SelectContent>
      </Select>

      <Select value={type} onValueChange={onTypeChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Filter by type" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="ALL">All Types</SelectItem>

          <SelectItem value="TARGET_BASED">Target Based</SelectItem>

          <SelectItem value="TIME_BASED">Time Based</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
