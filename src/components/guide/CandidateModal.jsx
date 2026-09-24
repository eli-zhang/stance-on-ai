import React from 'react';
import styled from 'styled-components';
import { Modal, CloseButton } from 'react-bootstrap';
import SourceList from '../stances/SourceList';
import StanceSummary from '../stances/StanceSummary';

const ModalWrapper = styled(Modal)`
  .modal-content {
    border: 1px solid #e0e0dc;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: none;
  }
`;

const CloseButtonWrapper = styled.div`
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 10;
`;

const BodyContent = styled.div`
  padding: 1.5rem 1.5rem 1.75rem;
  position: relative;
`;

const HeaderSection = styled.div`
  margin-top: 0;
  margin-bottom: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const PhotoContainer = styled.div`
  width: 96px;
  height: 96px;
  min-width: 96px;
  min-height: 96px;
  border-radius: 50%;
  border: 2px solid #e0e0dc;
  overflow: hidden;
  background-color: #f1f1ef;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PhotoImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  object-position: 50% 0%;
`;

const FallbackAvatar = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #4b4453 0%, #2f2a33 100%);
  color: #f9f9f9;
  font-family: 'Prata', serif;
  font-size: 2rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  padding-top: 0.1em;
`;

const CandidateMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const PositionSubtitle = styled.div`
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #6c757d;
`;

const CandidateName = styled.h2`
  font-family: 'Newsreader', Georgia, serif;
  font-size: 1.65rem;
  font-weight: 700;
  color: #212529;
  line-height: 1.3;
  margin: 0;
`;

const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.35rem;
`;

const IncumbentTag = styled.span`
  background-color: #f1f1ef;
  color: #495057;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 2.5px 7px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  user-select: none;
`;

const PartyTag = styled.span`
  background-color: #f1f1ef;
  color: ${(p) => p.$color || '#495057'};
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 2.5px 7px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  user-select: none;
`;

const BallotTag = styled.span`
  background-color: #f1f1ef;
  color: #495057;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 2.5px 7px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
`;

const WebsiteButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #8a4a3e;
  font-size: 0.8125rem;
  font-weight: 600;
  text-decoration: none;
  padding: 0.35rem 0.75rem;
  border: 1px solid #e0e0dc;
  border-radius: 4px;
  background-color: #fafaf9;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  transition: all 0.15s ease;

  svg {
    width: 13px;
    height: 13px;
  }

  &:hover {
    color: #553333;
    border-color: #8a4a3e;
    background-color: #f5f5f3;
  }
`;

const SectionHeader = styled.h3`
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #2d3748;
  margin: 1.4rem 0 0.75rem 0;
  display: flex;
  align-items: center;
  gap: 0.6rem;

  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: #e5e7eb;
  }
`;

const NoteworthyContainer = styled.div`
  background-color: #fafaf9;
  border: 1px solid #eeeee9;
  border-radius: 6px;
  padding: 0.9rem 1.1rem;
  line-height: 1.5;
  font-size: 0.875rem;
  color: #3f4448;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const NoStanceAlert = styled.div`
  background-color: #fafaf9;
  border: 1px solid #eeeee9;
  border-radius: 6px;
  padding: 1rem 1.15rem;
  margin: 0.85rem 0;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const NoStanceAlertTitle = styled.h4`
  font-size: 0.9rem;
  font-weight: 700;
  color: #212529;
  margin-bottom: 0.3rem;
`;

const NoStanceAlertText = styled.p`
  font-size: 0.85rem;
  color: #6c757d;
  line-height: 1.5;
  margin: 0;
`;

const TopicCard = styled.div`
  margin-bottom: 0.85rem;
  padding: 0.85rem 1rem;
  background-color: #ffffff;
  border: 1px solid #e9ecef;
  border-left: 3px solid #cbd5e1;
  border-radius: 0 6px 6px 0;

  &:last-child {
    margin-bottom: 0;
  }
`;

const CardHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const TopicTitle = styled.h4`
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: #212529;
  margin: 0;
`;

const StanceBadge = styled.span`
  background-color: ${(p) => p.$bg};
  color: ${(p) => p.$color};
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
`;

const ModalSubsection = styled.div`
  margin-bottom: 0.65rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const ModalSubsectionTitle = styled.div`
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #6c757d;
  margin-bottom: 0.35rem;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const ItemBlock = styled.div`
  margin-bottom: 0.45rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px dashed #f0f0ee;

  &:last-child {
    border-bottom: none;
    margin-bottom: 0.15rem;
    padding-bottom: 0;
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
  margin-right: 0.45rem;
  vertical-align: middle;
`;

const TopicEvidence = styled.div`
  font-size: 0.85rem;
  line-height: 1.55;
  color: #3f4448;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const SourcesWrapper = styled.div`
  margin-top: 0.5rem;
  padding-top: 0.45rem;
  border-top: 1px solid #edf0f2;
`;

const SourcesHeading = styled.div`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #6c757d;
  margin-bottom: 0.2rem;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const FooterMetadata = styled.div`
  margin-top: 1.5rem;
  padding-top: 0.85rem;
  border-top: 1px solid #e9ecef;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.78rem;
  color: #6c757d;
  font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const PhotoAttribution = styled.span`
  font-size: 0.725rem;
  color: #8c939d;
`;

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function formatTopicName(topic) {
  if (!topic) return 'Position on AI';
  return topic
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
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

export default function CandidateModal({ show, onHide, candidate, contest, stance }) {
  if (!candidate) return null;

  const noteworthyContent =
    candidate.noteworthyInfo ||
    stance?.noteworthyInfo ||
    stance?.summary;

  const isNoAiStance = Boolean(stance?.noAiStanceFound);

  // Extract categories with either items or sources
  const categoriesList = stance?.categories
    ? Object.entries(stance.categories)
        .map(([title, data]) => ({ title, data }))
        .filter(
          ({ data }) =>
            (data.items && data.items.length > 0) ||
            (data.sources && data.sources.length > 0)
        )
    : [];

  // Collect all unique sources across all categories
  const allSources = [];
  const seenSources = new Set();
  if (stance?.categories) {
    Object.values(stance.categories).forEach((cat) => {
      (cat.sources || []).forEach((src) => {
        const url = typeof src === 'string' ? src : src?.url;
        if (url && !seenSources.has(url)) {
          seenSources.add(url);
          allSources.push(src);
        }
      });
    });
  }

  const partyColor = getPartyBadgeColor(candidate.party);

  return (
    <ModalWrapper show={show} onHide={onHide} size="lg" centered scrollable>
      <Modal.Body className="p-0">
        <BodyContent>
          <CloseButtonWrapper>
            <CloseButton onClick={onHide} aria-label="Close" />
          </CloseButtonWrapper>
          <HeaderSection>
            <PhotoContainer>
              {candidate.photo?.source ? (
                <PhotoImg src={candidate.photo.source} alt={candidate.name} />
              ) : (
                <FallbackAvatar>{getInitials(candidate.name)}</FallbackAvatar>
              )}
            </PhotoContainer>

            <CandidateMeta>
              {contest?.title && (
                <PositionSubtitle>
                  Candidate for {contest.title}
                </PositionSubtitle>
              )}
              <CandidateName>{candidate.name}</CandidateName>

              <TagContainer>
                {candidate.incumbent && <IncumbentTag>INCUMBENT</IncumbentTag>}
                {candidate.party && (
                  <PartyTag $color={partyColor}>{candidate.party}</PartyTag>
                )}
                {candidate.ballotDesignation && (
                  <BallotTag>{candidate.ballotDesignation}</BallotTag>
                )}
              </TagContainer>

              {candidate.website && (
                <div style={{ marginTop: '0.5rem' }}>
                  <WebsiteButton
                    href={candidate.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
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
                  </WebsiteButton>
                </div>
              )}
            </CandidateMeta>
          </HeaderSection>

          {noteworthyContent && (
            <>
              <SectionHeader>Noteworthy Info</SectionHeader>
              <NoteworthyContainer>
                {typeof noteworthyContent === 'string' ? (
                  <div>{noteworthyContent}</div>
                ) : (
                  <StanceSummary summary={noteworthyContent} />
                )}
              </NoteworthyContainer>
            </>
          )}

          {isNoAiStance && (
            <>
              <SectionHeader>Stance on AI</SectionHeader>
              <NoStanceAlert>
                <NoStanceAlertTitle>No AI Stance Found</NoStanceAlertTitle>
                <NoStanceAlertText>
                  We reviewed this candidate's campaign platform, voting record, and public statements, but found no documented positions or policies on artificial intelligence.
                </NoStanceAlertText>
              </NoStanceAlert>
            </>
          )}

          {categoriesList.length > 0 && (
            <>
              <SectionHeader>Stance Details & Sources</SectionHeader>
              <div>
                {categoriesList.map(({ title, data }) => {
                  const badgeColors = getStanceBadgeColors(data.stance);
                  const actionsTaken = data.items?.filter((it) => it.type === 'action_taken') || [];
                  const plans = data.items?.filter((it) => it.type === 'plan') || [];
                  const otherItems = data.items?.filter((it) => it.type !== 'action_taken' && it.type !== 'plan') || [];

                  return (
                    <TopicCard key={title}>
                      <CardHeaderRow>
                        <TopicTitle>{title}</TopicTitle>
                        {data.stance && (
                          <StanceBadge $bg={badgeColors.bg} $color={badgeColors.color}>
                            {data.stance}
                          </StanceBadge>
                        )}
                      </CardHeaderRow>

                      {actionsTaken.length > 0 && (
                        <ModalSubsection>
                          <ModalSubsectionTitle>Actions Taken</ModalSubsectionTitle>
                          {actionsTaken.map((item, idx) => {
                            const colors = getStanceBadgeColors(item.stance);
                            return (
                              <ItemBlock key={idx}>
                                <TopicEvidence>
                                  {item.stance && (
                                    <ItemStanceBadge $bg={colors.bg} $color={colors.color}>
                                      {item.stance}
                                    </ItemStanceBadge>
                                  )}
                                  {item.details}
                                </TopicEvidence>
                              </ItemBlock>
                            );
                          })}
                        </ModalSubsection>
                      )}

                      {plans.length > 0 && (
                        <ModalSubsection>
                          <ModalSubsectionTitle>Plans</ModalSubsectionTitle>
                          {plans.map((item, idx) => {
                            const colors = getStanceBadgeColors(item.stance);
                            return (
                              <ItemBlock key={idx}>
                                <TopicEvidence>
                                  {item.stance && (
                                    <ItemStanceBadge $bg={colors.bg} $color={colors.color}>
                                      {item.stance}
                                    </ItemStanceBadge>
                                  )}
                                  {item.details}
                                </TopicEvidence>
                              </ItemBlock>
                            );
                          })}
                        </ModalSubsection>
                      )}

                      {otherItems.length > 0 && (
                        <ModalSubsection>
                          {otherItems.map((item, idx) => {
                            const colors = getStanceBadgeColors(item.stance);
                            return (
                              <ItemBlock key={idx}>
                                <TopicEvidence>
                                  {item.stance && (
                                    <ItemStanceBadge $bg={colors.bg} $color={colors.color}>
                                      {item.stance}
                                    </ItemStanceBadge>
                                  )}
                                  {item.details}
                                </TopicEvidence>
                              </ItemBlock>
                            );
                          })}
                        </ModalSubsection>
                      )}

                      {data.sources && data.sources.length > 0 && (
                        <SourcesWrapper>
                          <SourcesHeading>Sources:</SourcesHeading>
                          <SourceList sources={data.sources} />
                        </SourcesWrapper>
                      )}
                    </TopicCard>
                  );
                })}
              </div>
            </>
          )}

          {/* Fallback for legacy topics structure if present */}
          {stance?.topics && stance.topics.length > 0 && (
            <>
              <SectionHeader>Stance Details & Sources</SectionHeader>
              <div>
                {stance.topics.map((topic, i) => (
                  <TopicCard key={topic.topic || i}>
                    <TopicTitle>{formatTopicName(topic.topic)}</TopicTitle>
                    {topic.evidence && (
                      <TopicEvidence>{topic.evidence}</TopicEvidence>
                    )}
                    <SourceList sources={topic.sources} />
                  </TopicCard>
                ))}
              </div>
            </>
          )}

          {/* Comprehensive Sources Section if not already covered */}
          {allSources.length > 0 && categoriesList.length === 0 && (
            <>
              <SectionHeader>Reviewed Sources</SectionHeader>
              <NoteworthyContainer>
                <SourceList sources={allSources} />
              </NoteworthyContainer>
            </>
          )}

          {(stance?.lastResearched || candidate.photo?.attribution) && (
            <FooterMetadata>
              {stance?.lastResearched && (
                <div>
                  Last researched: {stance.lastResearched}
                  {stance.researchStatus && ` · Status: ${stance.researchStatus}`}
                </div>
              )}
              {candidate.photo?.attribution && (
                <PhotoAttribution>
                  Photo: {candidate.photo.attribution}
                </PhotoAttribution>
              )}
            </FooterMetadata>
          )}
        </BodyContent>
      </Modal.Body>
    </ModalWrapper>
  );
}
