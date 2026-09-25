import React, { useState } from 'react';
import styled from 'styled-components';
import { getStance } from '../../data';
import SourceList from '../stances/SourceList';

const CATEGORIES = [
  { key: 'Superintelligence risks', label: 'Superintelligence risks' },
  { key: 'Economic displacement', label: 'Economic displacement' },
  { key: 'Economic growth and datacenters', label: 'Economic growth and datacenters' },
  { key: 'Generative AI and intellectual property', label: 'Generative AI and IP' },
  { key: 'Education', label: 'Education' },
];

function getCategoryData(categories, key) {
  if (!categories) return null;
  if (categories[key]) return categories[key];
  const lower = key.toLowerCase();
  const foundKey = Object.keys(categories).find((k) => k.toLowerCase() === lower);
  return foundKey ? categories[foundKey] : null;
}

function getStanceBadgeColors(stance) {
  const upper = (stance || '').toUpperCase();
  if (upper === 'REGULATE') {
    return { bg: '#edf4fc', color: '#15457b' }; // subtle blue
  }
  if (upper === 'ADOPT') {
    return { bg: '#f3eff7', color: '#5e4e75' }; // soft muted lavender-plum (not bright)
  }
  if (upper === 'MIXED') {
    return { bg: '#f1f1ef', color: '#495057' }; // soft neutral gray
  }
  if (['OPPOSE', 'AGAINST', 'RESTRICT'].includes(upper)) {
    return { bg: '#faeceb', color: '#a83232' }; // soft muted red
  }
  if (['SUPPORT', 'INVESTMENT'].includes(upper)) {
    return { bg: '#edf4fc', color: '#15457b' };
  }
  return { bg: '#f1f1ef', color: '#495057' };
}

function getPartyBadgeColor(party) {
  const p = (party || '').toLowerCase();
  if (p.includes('democrat')) {
    return '#15457b'; // navy blue
  }
  if (p.includes('republican')) {
    return '#991b1b'; // brick red
  }
  return '#78350f'; // warm brown
}

const Card = styled.div`
  border: 1px solid ${(p) => (p.$disabled ? '#e2e2de' : '#e0e0dc')};
  border-radius: 8px;
  padding: 1.15rem 1.25rem 1rem;
  background-color: ${(p) => (p.$disabled ? '#fafaf9' : '#ffffff')};
  height: 100%;
  display: flex;
  flex-direction: column;
  opacity: ${(p) => (p.$disabled ? 0.65 : 1)};
  filter: ${(p) => (p.$disabled ? 'grayscale(0.85)' : 'none')};
  box-shadow: none;
  transition: background-color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background-color: ${(p) => (p.$disabled ? '#fafaf9' : '#f8f8f6')};
    border-color: ${(p) => (p.$disabled ? '#e2e2de' : '#cfcfc9')};
  }
`;

const HeaderTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
  flex-wrap: wrap;
`;

const Name = styled.h3`
  font-family: 'Newsreader', Georgia, serif;
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0;
  color: ${(p) => (p.$disabled ? '#767676' : '#212529')};
  line-height: 1.3;
`;

const BadgesGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
`;

const IncumbentBadge = styled.span`
  background-color: #f1f1ef;
  color: #495057;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 2.5px 7px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  user-select: none;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  margin-top: -4px;
`;

const PartyBadge = styled.span`
  background-color: #f1f1ef;
  color: ${(p) => p.$color || '#495057'};
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 2.5px 7px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  user-select: none;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  margin-top: -4px;
`;

const Divider = styled.hr`
  border: 0;
  border-top: 1px solid #f0f0ee;
  margin: 0 0 0.4rem 0;
`;

const CategoriesList = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 0.85rem;
`;

const CategoryItem = styled.div`
  border-bottom: 1px solid #f0f0ee;
  padding: 0.55rem 0;

  &:first-child {
    padding-top: 0.1rem;
  }

  &:last-child {
    border-bottom: none;
    padding-bottom: 0.1rem;
  }
`;

const CategoryHeader = styled.button`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  border: none;
  padding: 0.2rem 0;
  text-align: left;
  cursor: pointer;
  outline: none;

  &:hover span:first-child {
    color: #111827;
  }
`;

const CategoryLabel = styled.span`
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #2d3748;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const CategoryRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
`;

const StanceBadge = styled.span`
  background-color: ${(p) => p.$bg};
  color: ${(p) => p.$color};
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 2.5px 7.5px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  user-select: none;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const Chevron = styled.svg`
  width: 14px;
  height: 14px;
  color: #9ca3af;
  transition: transform 0.2s ease;
  transform: ${(p) => (p.$open ? 'rotate(180deg)' : 'rotate(0deg)')};
  flex-shrink: 0;
`;

const ExpandedContent = styled.div`
  padding: 0.65rem 0.85rem;
  margin-top: 0.4rem;
  background-color: #fafaf9;
  border-radius: 6px;
  border-left: 3px solid #cbd5e1;
  font-size: 0.8125rem;
  color: #3f4448;
  line-height: 1.5;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const Subsection = styled.div`
  margin-bottom: 0.65rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SubsectionTitle = styled.div`
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #6c757d;
  margin-bottom: 0.35rem;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const StanceDetailItem = styled.div`
  margin-bottom: 0.45rem;
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  line-height: 1.5;

  &:last-child {
    margin-bottom: 0;
  }
`;

const ItemStanceBadge = styled.span`
  background-color: ${(p) => p.$bg};
  color: ${(p) => p.$color};
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 1.5px 5.5px;
  border-radius: 3px;
  display: inline-flex;
  align-items: center;
  user-select: none;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  flex-shrink: 0;
`;

const SourcesSection = styled.div`
  margin-top: 0.5rem;
  padding-top: 0.4rem;
  border-top: 1px dashed #e2e8f0;
  font-size: 0.75rem;
`;

const SourcesTitle = styled.div`
  font-weight: 600;
  color: #6c757d;
  margin-bottom: 0.2rem;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const NoStanceBox = styled.div`
  background-color: #fafaf9;
  border: 1px solid #eeeee9;
  border-radius: 6px;
  padding: 0.85rem 1rem;
  margin-bottom: 1rem;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const NoStanceTitle = styled.div`
  font-size: 0.8125rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const NoStanceText = styled.div`
  font-size: 0.78125rem;
  color: #6c757d;
  line-height: 1.45;
`;

const UnresearchedBox = styled.div`
  padding: 1rem 0.5rem;
  text-align: center;
  color: #6c757d;
  font-size: 0.8125rem;
  margin-bottom: 1rem;
  font-style: italic;
  line-height: 1.45;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const CardFooter = styled.div`
  margin-top: auto;
  padding-top: 0.85rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
`;

const WebsiteLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #8a4a3e;
  font-size: 0.8125rem;
  font-weight: 500;
  text-decoration: none;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  transition: color 0.15s ease;

  svg {
    width: 13px;
    height: 13px;
    flex-shrink: 0;
  }

  &:hover {
    color: #553333;
    text-decoration: underline;
  }
`;

const FullProfileButton = styled.button`
  background-color: #1a1a2e;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  padding: 0.4rem 0.95rem;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  transition: background-color 0.15s ease, opacity 0.15s ease;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background-color: #2e2e48;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export default function CandidateCard({
  candidate,
  contest,
  onInfo,
}) {
  const [expandedCategories, setExpandedCategories] = useState({});

  if (candidate.isPlaceholder) {
    return (
      <Card $disabled>
        <Name $disabled className="text-muted">{candidate.name}</Name>
        <UnresearchedBox>Filing deadline has not passed; roster may change.</UnresearchedBox>
      </Card>
    );
  }

  const stance = getStance(candidate.id);
  const isNoAiStance = Boolean(stance?.noAiStanceFound);

  // Collect only the categories present for this candidate with items
  const presentCategories = CATEGORIES.map((cat) => {
    const data = getCategoryData(stance?.categories, cat.key);
    const hasItems = data?.items && data.items.length > 0;
    return hasItems ? { ...cat, data } : null;
  }).filter(Boolean);

  const hasStances = presentCategories.length > 0;
  const isResearched = hasStances || isNoAiStance;
  const isDisabled = !isResearched;

  const toggleCategory = (key) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const partyColor = getPartyBadgeColor(candidate.party);

  return (
    <Card $disabled={isDisabled}>
      <HeaderTop>
        <Name $disabled={isDisabled}>{candidate.name}</Name>
        <BadgesGroup>
          {candidate.incumbent && <IncumbentBadge>INCUMBENT</IncumbentBadge>}
          {candidate.party && (
            <PartyBadge $color={partyColor}>
              {candidate.party}
            </PartyBadge>
          )}
        </BadgesGroup>
      </HeaderTop>

      <Divider />

      {hasStances && (
        <CategoriesList>
          {presentCategories.map((cat) => {
            const isExpanded = Boolean(expandedCategories[cat.key]);
            const badgeColors = getStanceBadgeColors(cat.data.stance);

            const actionsTaken = cat.data.items?.filter((it) => it.type === 'action_taken') || [];
            const plans = cat.data.items?.filter((it) => it.type === 'plan') || [];
            const otherItems = cat.data.items?.filter((it) => it.type !== 'action_taken' && it.type !== 'plan') || [];

            return (
              <CategoryItem key={cat.key}>
                <CategoryHeader
                  type="button"
                  onClick={() => toggleCategory(cat.key)}
                  aria-expanded={isExpanded}
                >
                  <CategoryLabel>{cat.label}</CategoryLabel>
                  <CategoryRight>
                    {cat.data.stance && (
                      <StanceBadge $bg={badgeColors.bg} $color={badgeColors.color}>
                        {cat.data.stance}
                      </StanceBadge>
                    )}
                    <Chevron
                      $open={isExpanded}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </Chevron>
                  </CategoryRight>
                </CategoryHeader>

                {isExpanded && (
                  <ExpandedContent>
                    {actionsTaken.length > 0 && (
                      <Subsection>
                        <SubsectionTitle>Actions Taken</SubsectionTitle>
                        {actionsTaken.map((item, idx) => {
                          const colors = getStanceBadgeColors(item.stance);
                          return (
                            <StanceDetailItem key={idx}>
                              {item.stance && (
                                <ItemStanceBadge $bg={colors.bg} $color={colors.color}>
                                  {item.stance}
                                </ItemStanceBadge>
                              )}
                              <span>{item.details}</span>
                            </StanceDetailItem>
                          );
                        })}
                      </Subsection>
                    )}

                    {plans.length > 0 && (
                      <Subsection>
                        <SubsectionTitle>Plans</SubsectionTitle>
                        {plans.map((item, idx) => {
                          const colors = getStanceBadgeColors(item.stance);
                          return (
                            <StanceDetailItem key={idx}>
                              {item.stance && (
                                <ItemStanceBadge $bg={colors.bg} $color={colors.color}>
                                  {item.stance}
                                </ItemStanceBadge>
                              )}
                              <span>{item.details}</span>
                            </StanceDetailItem>
                          );
                        })}
                      </Subsection>
                    )}

                    {otherItems.length > 0 && (
                      <Subsection>
                        {otherItems.map((item, idx) => {
                          const colors = getStanceBadgeColors(item.stance);
                          return (
                            <StanceDetailItem key={idx}>
                              {item.stance && (
                                <ItemStanceBadge $bg={colors.bg} $color={colors.color}>
                                  {item.stance}
                                </ItemStanceBadge>
                              )}
                              <span>{item.details}</span>
                            </StanceDetailItem>
                          );
                        })}
                      </Subsection>
                    )}

                    {cat.data.sources && cat.data.sources.length > 0 && (
                      <SourcesSection>
                        <SourcesTitle>Sources:</SourcesTitle>
                        <SourceList sources={cat.data.sources} />
                      </SourcesSection>
                    )}
                  </ExpandedContent>
                )}
              </CategoryItem>
            );
          })}
        </CategoriesList>
      )}

      {isNoAiStance && (
        <NoStanceBox>
          <NoStanceTitle>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            No AI Stance Found
          </NoStanceTitle>
          <NoStanceText>
            No public statements, voting records, or policy positions on AI were found for this candidate.
          </NoStanceText>
        </NoStanceBox>
      )}

      {isDisabled && (
        <UnresearchedBox>
          We're still researching this candidate! Check back soon.
        </UnresearchedBox>
      )}

      <CardFooter>
        {candidate.website ? (
          <WebsiteLink href={candidate.website} target="_blank" rel="noopener noreferrer">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Campaign Website
          </WebsiteLink>
        ) : (
          <div />
        )}

        <FullProfileButton
          type="button"
          disabled={isDisabled}
          onClick={() => {
            if (!isDisabled && onInfo) {
              onInfo(candidate, contest, stance);
            }
          }}
        >
          Full Profile &rarr;
        </FullProfileButton>
      </CardFooter>
    </Card>
  );
}
