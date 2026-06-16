import { companies, Company } from '@/lib/companies';
import { TbBuilding } from 'react-icons/tb';

interface CompanySelectorProps {
  selectedCompany: string;
  onSelect: (companyId: string) => void;
}

export default function CompanySelector({ selectedCompany, onSelect }: CompanySelectorProps) {
  const selected = companies.find(c => c.id === selectedCompany);

  return (
    <div className="glass-card p-5 mb-6">
      <label className="block text-sm font-semibold text-cyan-400 mb-3 flex items-center gap-2">
        <TbBuilding size={18} />
        Select Target Company
      </label>
      
      <select
        value={selectedCompany}
        onChange={(e) => onSelect(e.target.value)}
        className="w-full input-dark p-3.5 rounded-lg text-white appearance-none cursor-pointer"
        style={{ backgroundImage: 'none' }}
      >
        <option value="" className="bg-dark-secondary">Choose a company...</option>
        {companies.map((company) => (
          <option key={company.id} value={company.id} className="bg-dark-secondary">
            {company.name} — {company.industry}
          </option>
        ))}
      </select>
      
      {selected && (
        <div className="mt-4 p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
          <p className="text-sm text-gray-300">
            <span className="text-purple-400 font-medium">Format:</span> {selected.format}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Your resume will be tailored for {selected.name}
          </p>
        </div>
      )}
    </div>
  );
}