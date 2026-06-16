import { useState } from 'react'
import { companies, Company } from '@/lib/companies'
import { TbBuilding, TbSearch } from 'react-icons/tb'

interface CompanySelectorProps {
  selectedCompany: string
  onSelect: (companyId: string) => void
  customCompany?: { name: string; industry: string }
  onCustomCompanyChange?: (custom: { name: string; industry: string }) => void
}

export default function CompanySelector({
  selectedCompany,
  onSelect,
  customCompany,
  onCustomCompanyChange,
}: CompanySelectorProps) {
  const [isCustom, setIsCustom] = useState(selectedCompany === 'custom')
  const [searchTerm, setSearchTerm] = useState('')

  const selected = companies.find(c => c.id === selectedCompany)

  const filteredCompanies = searchTerm
    ? companies.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.industry.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : companies

  const handleSelectChange = (value: string) => {
    if (value === 'custom') {
      setIsCustom(true)
      onSelect('custom')
    } else {
      setIsCustom(false)
      onSelect(value)
    }
  }

  const getCompanyDisplay = (company: Company) => {
    return `${company.name} — ${company.industry}`
  }

  return (
    <div className="glass-card p-5 mb-6">
      <label className="block text-sm font-semibold text-cyan-400 mb-3 flex items-center gap-2">
        <TbBuilding size={18} />
        Select Target Company
      </label>

      {/* Search bar */}
      <div className="relative mb-3">
        <TbSearch size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Search company or industry..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full input-dark p-3 pl-10"
        />
      </div>

      <select
        value={selectedCompany}
        onChange={(e) => handleSelectChange(e.target.value)}
        className="w-full input-dark p-3.5 rounded-lg text-white appearance-none cursor-pointer"
        style={{ backgroundImage: 'none' }}
      >
        <option value="" className="bg-dark-secondary">Choose a company...</option>
        {filteredCompanies.map((company) => (
          <option key={company.id} value={company.id} className="bg-dark-secondary">
            {getCompanyDisplay(company)}
          </option>
        ))}
        <option value="custom" className="bg-dark-secondary font-semibold text-purple-400">
          + Other / Custom Company
        </option>
      </select>

      {isCustom && (
        <div className="mt-4 p-4 rounded-lg bg-purple-500/10 border border-purple-500/20 space-y-3">
          <p className="text-sm text-purple-400 font-medium">Custom Company Details</p>
          <input
            type="text"
            placeholder="Company Name (e.g., Tesla)"
            value={customCompany?.name || ''}
            onChange={(e) =>
              onCustomCompanyChange?.({
                name: e.target.value,
                industry: customCompany?.industry || '',
              })
            }
            className="w-full input-dark p-3"
          />
          <input
            type="text"
            placeholder="Industry (e.g., Automotive / Tech)"
            value={customCompany?.industry || ''}
            onChange={(e) =>
              onCustomCompanyChange?.({
                name: customCompany?.name || '',
                industry: e.target.value,
              })
            }
            className="w-full input-dark p-3"
          />
          <p className="text-xs text-gray-400">
            We will use a professional ATS-friendly format for this company.
          </p>
        </div>
      )}

      {selected && !isCustom && (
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
  )
}