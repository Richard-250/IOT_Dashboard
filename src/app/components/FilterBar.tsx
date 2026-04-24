import { Calendar, MapPin, Building2, Box, Activity, Clock } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface FilterBarProps {
  filters: {
    dateRange: string;
    site: string;
    vendor: string;
    assetClass: string;
    status: string;
    shift: string;
  };
  setFilters: (filters: any) => void;
}

export function FilterBar({ filters, setFilters }: FilterBarProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-3">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <Select 
            value={filters.dateRange} 
            onValueChange={(value) => setFilters({ ...filters, dateRange: value })}
          >
            <SelectTrigger className="w-40 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Today">Today</SelectItem>
              <SelectItem value="Last 7 days">Last 7 days</SelectItem>
              <SelectItem value="Last 30 days">Last 30 days</SelectItem>
              <SelectItem value="Last 90 days">Last 90 days</SelectItem>
              <SelectItem value="Custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-500" />
          <Select 
            value={filters.site} 
            onValueChange={(value) => setFilters({ ...filters, site: value })}
          >
            <SelectTrigger className="w-40 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Sites">All Sites</SelectItem>
              <SelectItem value="Site A - North">Site A - North</SelectItem>
              <SelectItem value="Site B - East">Site B - East</SelectItem>
              <SelectItem value="Site C - South">Site C - South</SelectItem>
              <SelectItem value="Site D - West">Site D - West</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-gray-500" />
          <Select 
            value={filters.vendor} 
            onValueChange={(value) => setFilters({ ...filters, vendor: value })}
          >
            <SelectTrigger className="w-40 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Vendors">All Vendors</SelectItem>
              <SelectItem value="Caterpillar">Caterpillar</SelectItem>
              <SelectItem value="Komatsu">Komatsu</SelectItem>
              <SelectItem value="Volvo">Volvo</SelectItem>
              <SelectItem value="Hitachi">Hitachi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Box className="w-4 h-4 text-gray-500" />
          <Select 
            value={filters.assetClass} 
            onValueChange={(value) => setFilters({ ...filters, assetClass: value })}
          >
            <SelectTrigger className="w-40 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Classes">All Classes</SelectItem>
              <SelectItem value="Excavator">Excavator</SelectItem>
              <SelectItem value="Dump Truck">Dump Truck</SelectItem>
              <SelectItem value="Loader">Loader</SelectItem>
              <SelectItem value="Dozer">Dozer</SelectItem>
              <SelectItem value="Generator">Generator</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-gray-500" />
          <Select 
            value={filters.status} 
            onValueChange={(value) => setFilters({ ...filters, status: value })}
          >
            <SelectTrigger className="w-40 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Idle">Idle</SelectItem>
              <SelectItem value="Offline">Offline</SelectItem>
              <SelectItem value="Maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-500" />
          <Select 
            value={filters.shift} 
            onValueChange={(value) => setFilters({ ...filters, shift: value })}
          >
            <SelectTrigger className="w-40 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Shifts">All Shifts</SelectItem>
              <SelectItem value="Day Shift">Day Shift</SelectItem>
              <SelectItem value="Night Shift">Night Shift</SelectItem>
              <SelectItem value="Morning">Morning</SelectItem>
              <SelectItem value="Evening">Evening</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
