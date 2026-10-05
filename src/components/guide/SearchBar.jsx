import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { Container } from 'react-bootstrap';
import { CATEGORIES } from '../../data';

const Section = styled.section`
  padding: 2rem 0;
  background: #fff;
  border-bottom: 1px solid #e8e8e4;
`;

const Heading = styled.h2`
  font-family: 'Newsreader', serif;
  font-size: 1.5rem;
  margin-bottom: 0.85rem;
  color: #212529;
`;

const ControlsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  flex: 1 1 280px;
  max-width: 28rem;
`;

const SearchIcon = styled.svg`
  position: absolute;
  left: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: #8c8c88;
  pointer-events: none;
`;

const StyledInput = styled.input`
  width: 100%;
  height: 42px;
  padding: 0.5rem 2.2rem 0.5rem 2.5rem;
  font-size: 0.9375rem;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #212529;
  background-color: #fff;
  border: 1px solid #ced4da;
  border-radius: 6px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: #8c8c88;
  }

  &:focus {
    outline: none;
    border-color: #798696;
    box-shadow: 0 0 0 3px rgba(21, 69, 123, 0.12);
  }
`;

const ClearSearchButton = styled.button`
  position: absolute;
  right: 0.65rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #8c8c88;
  cursor: pointer;
  padding: 0.2rem 0.4rem;
  font-size: 1.15rem;
  line-height: 1;
  border-radius: 4px;

  &:hover {
    color: #212529;
  }
`;

const FilterAreaWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownToggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 42px;
  padding: 0.5rem 0.95rem;
  font-size: 0.9rem;
  font-weight: 500;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  color: ${(p) => (p.$hasFilter ? '#15457b' : '#3c4043')};
  background-color: ${(p) => (p.$hasFilter ? '#f0f5fc' : '#ffffff')};
  border: 1px solid ${(p) => (p.$hasFilter ? '#15457b' : '#ced4da')};
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${(p) => (p.$hasFilter ? '#e4edf9' : '#f8f9fa')};
    border-color: ${(p) => (p.$hasFilter ? '#0f3866' : '#b5bcc4')};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(21, 69, 123, 0.15);
  }
`;

const FilterBadge = styled.span`
  background-color: #15457b;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  border-radius: 10px;
  padding: 1px 6.5px;
  line-height: 1.3;
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 1000;
  min-width: 290px;
  background-color: #ffffff;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
  padding: 0.75rem 0;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const DropdownHeader = styled.div`
  padding: 0.35rem 1rem 0.65rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f0f0ee;
`;

const DropdownTitle = styled.span`
  font-size: 0.8125rem;
  font-weight: 700;
  color: #495057;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionLink = styled.button`
  background: transparent;
  border: none;
  padding: 0;
  font-size: 0.775rem;
  font-weight: 600;
  color: #15457b;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
    color: #0d2d52;
  }
`;

const CategoryOption = styled.label`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 1rem;
  margin: 0;
  cursor: pointer;
  user-select: none;
  font-size: 0.875rem;
  color: #212529;
  transition: background-color 0.12s ease;

  &:hover {
    background-color: #f8f9fa;
  }

  input[type='checkbox'] {
    width: 16px;
    height: 16px;
    accent-color: #15457b;
    cursor: pointer;
  }
`;

const QuickPillsRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.85rem;
`;

const PillsLabel = styled.span`
  font-size: 0.8125rem;
  font-weight: 600;
  color: #6c757d;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  margin-right: 0.25rem;
`;

const PillButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8125rem;
  font-weight: ${(p) => (p.$active ? '600' : '500')};
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  color: ${(p) => (p.$active ? '#ffffff' : '#3c4043')};
  background-color: ${(p) => (p.$active ? '#15457b' : '#f1f1ef')};
  border: 1px solid ${(p) => (p.$active ? '#15457b' : '#e0e0dc')};
  cursor: pointer;
  transition: all 0.15s ease;
  user-select: none;

  &:hover {
    background-color: ${(p) => (p.$active ? '#0f3866' : '#e6e6e2')};
    border-color: ${(p) => (p.$active ? '#0f3866' : '#d0d0ca')};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px rgba(21, 69, 123, 0.2);
  }
`;

const RemoveX = styled.span`
  font-size: 1rem;
  line-height: 0.7;
  margin-left: 2px;
  opacity: 0.85;

  &:hover {
    opacity: 1;
  }
`;

const ClearAllPillsButton = styled.button`
  background: transparent;
  border: none;
  color: #8c4a3e;
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.3rem 0.5rem;
  cursor: pointer;
  text-decoration: underline;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;

  &:hover {
    color: #552222;
  }
`;

export default function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCategories = [],
  onCategoriesChange = () => { },
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside or Escape
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleToggleCategory = (key) => {
    if (selectedCategories.includes(key)) {
      onCategoriesChange(selectedCategories.filter((k) => k !== key));
    } else {
      onCategoriesChange([...selectedCategories, key]);
    }
  };

  const handleSelectAll = () => {
    onCategoriesChange(CATEGORIES.map((c) => c.key));
  };

  const handleClearAll = () => {
    onCategoriesChange([]);
  };

  const hasFilter = selectedCategories.length > 0;

  return (
    <Section id="search">
      <Container>
        <Heading>Search and filter candidates</Heading>
        <ControlsRow>
          <SearchInputWrapper>
            <SearchIcon viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </SearchIcon>
            <StyledInput
              type="search"
              placeholder="Search by candidate, office, or stance…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search candidates"
            />
            {searchQuery && (
              <ClearSearchButton
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search input"
              >
                ×
              </ClearSearchButton>
            )}
          </SearchInputWrapper>

          <FilterAreaWrapper ref={dropdownRef}>
            <DropdownToggle
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              $hasFilter={hasFilter}
              aria-expanded={isOpen}
              aria-haspopup="true"
              aria-label="Filter candidates by issue"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
              <span>
                {selectedCategories.length === 0
                  ? 'Filter by issue'
                  : selectedCategories.length === 1
                    ? '1 issue selected'
                    : `${selectedCategories.length} issues selected`}
              </span>
              {hasFilter && <FilterBadge>{selectedCategories.length}</FilterBadge>}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.15s ease',
                }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </DropdownToggle>

            {isOpen && (
              <DropdownMenu role="menu">
                <DropdownHeader>
                  <DropdownTitle>AI Issues</DropdownTitle>
                  <ActionButtons>
                    <ActionLink type="button" onClick={handleSelectAll}>
                      Select all
                    </ActionLink>
                    <span style={{ color: '#ced4da' }}>|</span>
                    <ActionLink type="button" onClick={handleClearAll}>
                      Clear
                    </ActionLink>
                  </ActionButtons>
                </DropdownHeader>
                {CATEGORIES.map((cat) => {
                  const isChecked = selectedCategories.includes(cat.key);
                  return (
                    <CategoryOption key={cat.key}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleCategory(cat.key)}
                      />
                      <span>{cat.label}</span>
                    </CategoryOption>
                  );
                })}
              </DropdownMenu>
            )}
          </FilterAreaWrapper>
        </ControlsRow>

        <QuickPillsRow>
          <PillsLabel>Issues:</PillsLabel>
          <PillButton
            type="button"
            $active={!hasFilter}
            onClick={handleClearAll}
          >
            All issues
          </PillButton>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategories.includes(cat.key);
            return (
              <PillButton
                key={cat.key}
                type="button"
                $active={isSelected}
                onClick={() => handleToggleCategory(cat.key)}
                aria-pressed={isSelected}
              >
                <span>{cat.label}</span>
                {isSelected && <RemoveX aria-hidden="true">&times;</RemoveX>}
              </PillButton>
            );
          })}
          {hasFilter && (
            <ClearAllPillsButton type="button" onClick={handleClearAll}>
              Clear all
            </ClearAllPillsButton>
          )}
        </QuickPillsRow>
      </Container>
    </Section>
  );
}
