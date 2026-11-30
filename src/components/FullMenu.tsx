import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, ShieldAlert, Sparkles, Utensils, X } from 'lucide-react'
import {
  MENU_CATEGORIES,
  type MenuCategory,
  type MenuGroup,
  type MenuTabId,
} from '../data/menuData'

interface FullMenuProps {
  activeTab: MenuTabId
  onTabChange: (tabId: MenuTabId) => void
}

function MenuGroupCard({ group }: { group: MenuGroup }) {
  if (group.layout === 'table') {
    const isDense = group.columns.length >= 4

    return (
      <div className="overflow-hidden rounded-2xl border border-[#E6DDD1] bg-[#FFFDF9] shadow-[0_2px_12px_rgba(30,23,19,0.04)]">
        {/* Group Header */}
        <div className="border-b border-[#EFE7DC] bg-[#F7F0E6]/70 px-4 py-4 sm:px-6">
          <h3 className="font-display text-xl font-semibold text-[#1E1713] sm:text-2xl">
            {group.title}
          </h3>
          {group.subtitle && (
            <p className="mt-0.5 text-xs text-[#65574E] sm:text-sm">
              {group.subtitle}
            </p>
          )}
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#EFE7DC] bg-[#FAF6F0]/70 text-[10px] font-bold uppercase tracking-[0.12em] text-[#65574E] sm:text-[11px] sm:tracking-[0.14em]">
                <th className="py-3 pl-3.5 pr-2 sm:pl-6">Item</th>
                {group.columns.map((col) => (
                  <th
                    key={col}
                    className={`py-3 text-right ${
                      isDense
                        ? 'px-1.5 sm:px-5'
                        : 'px-3 sm:px-6'
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EAE0]">
              {group.items.map((item) => (
                <tr
                  key={item.name}
                  className="transition-colors hover:bg-[#FAF6F0]/70"
                >
                  <td className="py-3.5 pl-3.5 pr-2 sm:pl-6">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="text-xs font-semibold text-[#1E1713] sm:text-[15px]">
                        {item.name}
                      </span>
                      {item.featured && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#C84B31]/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#C84B31] sm:px-2 sm:text-[10px]">
                          Popular
                        </span>
                      )}
                    </div>
                    {item.note && (
                      <p className="mt-0.5 text-[11px] text-[#65574E] sm:text-xs">
                        {item.note}
                      </p>
                    )}
                  </td>
                  {item.values.map((val, colIdx) => (
                    <td
                      key={`${item.name}-${colIdx}`}
                      className={`whitespace-nowrap py-3.5 text-right font-bold tabular-nums text-[#1E1713] ${
                        isDense
                          ? 'px-1.5 text-[11px] sm:px-5 sm:text-sm'
                          : 'px-3 text-xs sm:px-6 sm:text-sm'
                      }`}
                    >
                      <span
                        className={
                          colIdx === group.columns.length - 1
                            ? 'text-[#C84B31]'
                            : ''
                        }
                      >
                        {val}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E6DDD1] bg-[#FFFDF9] shadow-[0_2px_12px_rgba(30,23,19,0.04)]">
      {/* Group Header */}
      <div className="border-b border-[#EFE7DC] bg-[#F7F0E6]/70 px-4 py-4 sm:px-6">
        <h3 className="font-display text-xl font-semibold text-[#1E1713] sm:text-2xl">
          {group.title}
        </h3>
        {group.subtitle && (
          <p className="mt-0.5 text-xs text-[#65574E] sm:text-sm">
            {group.subtitle}
          </p>
        )}
      </div>

      {/* Item List Grid */}
      <ul className="grid grid-cols-1 divide-y divide-[#F2EAE0] md:grid-cols-2 md:divide-y-0">
        {group.items.map((item) => (
          <li
            key={item.name}
            className="flex items-start justify-between gap-4 border-[#F2EAE0] px-4 py-3.5 transition-colors hover:bg-[#FAF6F0]/75 sm:px-6 md:border-b md:odd:border-r"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-[#1E1713] sm:text-[15px]">
                  {item.name}
                </span>
                {item.featured && (
                  <span className="inline-flex items-center rounded-full bg-[#C84B31]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C84B31]">
                    Favorite
                  </span>
                )}
              </div>
              {item.note && (
                <p className="mt-0.5 text-xs text-[#65574E]">{item.note}</p>
              )}
            </div>

            <span className="shrink-0 whitespace-nowrap rounded-lg bg-[#FAF6F0] px-2.5 py-1 text-right text-xs font-bold tabular-nums text-[#C84B31] ring-1 ring-[#E6DDD1] sm:text-sm">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FullMenu({ activeTab, onTabChange }: FullMenuProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const tabsRef = useRef<HTMLDivElement>(null)

  const trimmedQuery = searchQuery.trim().toLowerCase()
  const isSearching = trimmedQuery.length > 0

  const currentCategory = useMemo(
    () =>
      MENU_CATEGORIES.find((cat) => cat.id === activeTab) ?? MENU_CATEGORIES[0],
    [activeTab],
  )

  // Global search across all categories when query is entered
  const filteredCategories = useMemo(() => {
    if (!isSearching) return []

    const results: Array<{ category: MenuCategory; groups: MenuGroup[] }> = []

    for (const category of MENU_CATEGORIES) {
      const catMatch =
        category.label.toLowerCase().includes(trimmedQuery) ||
        category.description.toLowerCase().includes(trimmedQuery)

      const matchedGroups: MenuGroup[] = []

      for (const group of category.groups) {
        const groupMatch =
          catMatch ||
          group.title.toLowerCase().includes(trimmedQuery) ||
          (group.subtitle?.toLowerCase().includes(trimmedQuery) ?? false)

        if (group.layout === 'table') {
          const items = groupMatch
            ? group.items
            : group.items.filter(
                (item) =>
                  item.name.toLowerCase().includes(trimmedQuery) ||
                  (item.note?.toLowerCase().includes(trimmedQuery) ?? false) ||
                  item.values.some((v) =>
                    v.toLowerCase().includes(trimmedQuery),
                  ),
              )
          if (items.length > 0) {
            matchedGroups.push({ ...group, items })
          }
        } else {
          const items = groupMatch
            ? group.items
            : group.items.filter(
                (item) =>
                  item.name.toLowerCase().includes(trimmedQuery) ||
                  (item.note?.toLowerCase().includes(trimmedQuery) ?? false) ||
                  item.price.toLowerCase().includes(trimmedQuery),
              )
          if (items.length > 0) {
            matchedGroups.push({ ...group, items })
          }
        }
      }

      if (matchedGroups.length > 0) {
        results.push({ category, groups: matchedGroups })
      }
    }

    return results
  }, [isSearching, trimmedQuery])

  const totalSearchMatches = useMemo(
    () =>
      filteredCategories.reduce(
        (acc, entry) =>
          acc + entry.groups.reduce((gAcc, g) => gAcc + g.items.length, 0),
        0,
      ),
    [filteredCategories],
  )

  return (
    <section
      id="menu"
      className="scroll-mt-16 border-t border-[#E6DDD1] bg-[#FAF6F0] py-20 text-[#1E1713] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C84B31]">
              <Utensils className="h-3.5 w-3.5" />
              <span>Freshly Prepared • Nepali Rupees (Rs.)</span>
            </p>
            <h2 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#1E1713] sm:text-4xl lg:text-5xl">
              Full Courtyard Menu
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#65574E]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search laphing, keema, momo, yomari, tea..."
              aria-label="Search full menu"
              className="w-full rounded-full border border-[#DDD1C2] bg-[#FFFDF9] py-3 pl-11 pr-10 text-sm text-[#1E1713] shadow-xs placeholder:text-[#8E7F74] focus:border-[#C84B31] focus:outline-none focus:ring-2 focus:ring-[#C84B31]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#EFE7DC] text-[#65574E] hover:bg-[#C84B31] hover:text-[#FAF6F0]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Scrollable Category Tabs */}
        <div className="sticky top-16 z-30 -mx-4 mt-8 border-y border-[#E6DDD1]/80 bg-[#FAF6F0]/95 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-3">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Menu Categories"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = !isSearching && activeTab === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSearchQuery('')
                    onTabChange(category.id)
                  }}
                  className={`relative shrink-0 cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none ${
                    isSelected
                      ? 'text-[#FAF6F0]'
                      : 'text-[#65574E] hover:bg-[#EFE7DC]/70 hover:text-[#1E1713]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeMenuTabPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#C84B31] shadow-[0_4px_14px_rgba(200,75,49,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Search Results OR Active Tab Content */}
        {isSearching ? (
          <div className="mt-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6DDD1] bg-[#FFFDF9] px-4 py-3 text-sm">
              <p className="text-[#65574E]">
                Showing{' '}
                <strong className="font-bold text-[#1E1713]">
                  {totalSearchMatches}
                </strong>{' '}
                {totalSearchMatches === 1 ? 'item' : 'items'} matching{' '}
                <span className="font-semibold text-[#C84B31]">
                  &ldquo;{searchQuery.trim()}&rdquo;
                </span>
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="cursor-pointer text-xs font-semibold text-[#C84B31] underline underline-offset-4 hover:text-[#A93B24]"
              >
                Reset search
              </button>
            </div>

            {filteredCategories.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D6C7B6] bg-[#FFFDF9] px-6 py-14 text-center">
                <p className="font-display text-xl font-semibold text-[#1E1713]">
                  No dishes found for &ldquo;{searchQuery.trim()}&rdquo;
                </p>
                <p className="mt-2 text-sm text-[#65574E]">
                  Try searching for &ldquo;Laphing&rdquo;, &ldquo;Keema&rdquo;,
                  &ldquo;Momo&rdquo;, &ldquo;Corndog&rdquo;, &ldquo;Yomari&rdquo;,
                  or &ldquo;Tea&rdquo;.
                </p>
              </div>
            ) : (
              filteredCategories.map(({ category, groups }) => (
                <div key={category.id} className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl font-semibold text-[#1E1713]">
                      {category.label}
                    </h3>
                    {category.badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E69F38]/50 bg-[#E69F38]/15 px-3 py-1 text-xs font-semibold text-[#8A560F]">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {category.badge}
                      </span>
                    )}
                  </div>
                  <div className="space-y-5">
                    {groups.map((group) => (
                      <MenuGroupCard key={group.id} group={group} />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-8 space-y-6"
          >
            {/* Category Intro Row */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-sm leading-relaxed text-[#65574E] sm:text-base">
                {currentCategory.description}
              </p>

              {currentCategory.badge && (
                <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#E69F38]/55 bg-[#FFF6E5] px-3.5 py-1.5 text-xs font-semibold text-[#85510A]">
                  <ShieldAlert className="h-3.5 w-3.5 text-[#C84B31]" />
                  <span>{currentCategory.badge}</span>
                </div>
              )}
            </div>

            {/* Category Groups */}
            <div className="space-y-6">
              {currentCategory.groups.map((group) => (
                <MenuGroupCard key={group.id} group={group} />
              ))}
            </div>

            {/* Helpful note */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DDD1] bg-[#F4ECE1]/70 px-5 py-4 text-xs text-[#65574E] sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-[#C84B31]" />
                All prices are in Nepali Rupees (Rs.). Want extra spicy chili
                oil or custom spice level? Just let our kitchen know!
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
