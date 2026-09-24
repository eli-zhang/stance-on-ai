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
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const PhotoContainer = styled.div`
  width: 104px;
  height: 104px;
  min-width: 104px;
  min-height: 104px;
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
  font-size: 2.2rem;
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
  font-family: 'Google Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6c757d;
`;

const CandidateName = styled.h2`
  font-family: 'Newsreader', Georgia, serif;
  font-size: 1.95rem;
  font-weight: 700;
  color: #212529;
  line-height: 1.5;
  margin: 0;
`;

const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.4rem;
`;

const AccentTag = styled.span`
  background-color: #b77f7f;
  color: #ffffff;
  font-family: Google Sans, sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 0.32rem 0.8rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
`;

const SectionHeader = styled.h3`
  font-family: Google Sans, sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #2d3748;
  margin: 1.5rem 0 0.85rem 0;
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
  border-radius: 8px;
  padding: 1rem 1.15rem;
  line-height: 1.5;
`;

const TopicCard = styled.div`
  margin-bottom: 1rem;
  padding: 0.9rem 1.1rem;
  background-color: #ffffff;
  border: 1px solid #e9ecef;
  border-left: 4px solid #b77f7f;
  border-radius: 0 8px 8px 0;

  &:last-child {
    margin-bottom: 0;
  }
`;

const TopicTitle = styled.h4`
  font-size: 0.95rem;
  font-weight: 700;
  color: #212529;
  margin: 0 0 0.4rem 0;
`;

const TopicEvidence = styled.p`
  font-size: 0.875rem;
  line-height: 1.55;
  color: #3f4448;
  margin-bottom: 0.5rem;
`;

const FooterMetadata = styled.div`
  margin-top: 1.75rem;
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.8rem;
  color: #6c757d;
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

export default function CandidateModal({ show, onHide, candidate, contest, stance }) {
  if (!candidate) return null;

  const noteworthyContent =
    candidate.noteworthyInfo ||
    stance?.noteworthyInfo ||
    stance?.summary;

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
                {candidate.incumbent && <AccentTag>Incumbent</AccentTag>}
                {candidate.party && <AccentTag>{candidate.party}</AccentTag>}
                {candidate.ballotDesignation && (
                  <AccentTag>{candidate.ballotDesignation}</AccentTag>
                )}
              </TagContainer>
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
