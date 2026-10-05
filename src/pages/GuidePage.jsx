import { useMemo, useState, useCallback } from 'react';
import styled from 'styled-components';
import { Container } from 'react-bootstrap';
import Hero from '../components/guide/Hero';
import DistrictFinder from '../components/guide/DistrictFinder';
import SearchBar from '../components/guide/SearchBar';
import RaceSection from '../components/guide/RaceSection';
import CandidateModal from '../components/guide/CandidateModal';
import Methodology from '../components/guide/Methodology';
import SectionTitle from '../components/guide/SectionTitle';
import useDistrict from '../hooks/useDistrict';
import { getElection, LEVEL_ORDER, LEVEL_LABELS } from '../data';
import { filterContests, groupContestsByLevel } from '../utils/filterContests';

const RacesSection = styled.section`
  padding: 2.5rem 0 4rem;
  scroll-margin-top: 5rem;
`;

const LevelHeading = styled.h3`
  font-family: 'Newsreader', serif;
  font-size: 1.6rem;
  font-weight: 500;
  color: #4c4c4cff;
  margin: 2rem 0 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #c3c3c3ff;

  &:first-child {
    margin-top: 0;
  }
`;

export default function GuidePage() {
  const election = getElection();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const { district, selectDistrict } = useDistrict();
  const [modal, setModal] = useState({
    show: false,
    candidate: null,
    contest: null,
    stance: null,
  });

  const filteredContests = useMemo(
    () =>
      filterContests(election.contests, {
        district,
        searchQuery,
      }),
    [election.contests, district, searchQuery]
  );

  const grouped = useMemo(
    () => groupContestsByLevel(filteredContests),
    [filteredContests]
  );

  const handleInfo = useCallback((candidate, contest, stance) => {
    setModal({ show: true, candidate, contest, stance });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModal((m) => ({ ...m, show: false }));
  }, []);

  const isSupervisorHighlighted = (contest) =>
    district && contest.district === district;

  return (
    <>
      <Hero />
      <main id="main-content">
        {/* {election.researchStatus === 'partial' && (
          <Alert variant="info" className="mb-0 rounded-0 text-center" style={{ backgroundColor: '#ac9999', color: '#fff', border: 'none' }}>
            Research is in progress. We're starting from the top of the ballot and working our way down.
          </Alert>
        )} */}
        <DistrictFinder district={district} onDistrictChange={selectDistrict} />
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategories={selectedCategories}
          onCategoriesChange={setSelectedCategories}
        />
        <RacesSection id="races">
          <Container>
            <SectionTitle number={2}>Review the candidates</SectionTitle>
            {LEVEL_ORDER.map((level) => {
              const contests = grouped[level];
              if (!contests?.length) return null;
              return (
                <div key={level}>
                  <LevelHeading>{LEVEL_LABELS[level]}</LevelHeading>
                  {contests.map((contest) => (
                    <RaceSection
                      key={contest.id}
                      contest={contest}
                      filteredCandidates={contest.filteredCandidates}
                      selectedCategories={selectedCategories}
                      onInfo={handleInfo}
                      highlighted={isSupervisorHighlighted(contest)}
                    />
                  ))}
                </div>
              );
            })}
            {filteredContests.length === 0 && (
              <p className="text-muted">No races match your search or district filter.</p>
            )}
          </Container>
        </RacesSection>
        <Methodology researchStatus={election.researchStatus} />
      </main>
      <CandidateModal
        show={modal.show}
        onHide={handleCloseModal}
        candidate={modal.candidate}
        contest={modal.contest}
        stance={modal.stance}
      />
    </>
  );
}
