import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {MapPin} from 'lucide-react';
import React, {useCallback, useState} from 'react';
import {BUSINESS_CONTACT, LONDON_COVERAGE_ZONES} from '../config/business';

type CoverageZone = (typeof LONDON_COVERAGE_ZONES)[number];

const CENTRAL_LONDON = {lat: 51.5074, lng: -0.1278};

interface ZoneMarkerProps {
  zone: CoverageZone;
  isSelected: boolean;
  onSelect: (zone: CoverageZone | null) => void;
}

const ZoneMarker: React.FC<ZoneMarkerProps> = ({zone, isSelected, onSelect}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const handleMarkerClick = useCallback(() => {
    onSelect(isSelected ? null : zone);
  }, [isSelected, onSelect, zone]);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={zone.position}
        title={`${zone.name} (${zone.postcodes})`}
        onClick={handleMarkerClick}
      >
        <Pin
          background={isSelected ? '#C6A15B' : '#0B1324'}
          borderColor="#FFFFFF"
          glyphColor={isSelected ? '#080B10' : '#C6A15B'}
          scale={isSelected ? 1.2 : 1.0}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => onSelect(null)}>
          <div className="p-1 text-[#0B1324] space-y-1">
            <p className="text-xs font-mono text-[#856322]">{zone.postcodes}</p>
            <h3 className="font-semibold text-sm">{zone.name}</h3>
            <p className="text-xs text-slate-600 leading-snug">{zone.focus}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

interface InteractiveLondonMapInnerProps {
  selectedZone: CoverageZone | null;
  onSelectZone: (zone: CoverageZone | null) => void;
}

const InteractiveLondonMapInner: React.FC<InteractiveLondonMapInnerProps> = ({
  selectedZone,
  onSelectZone,
}) => {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-[420px] bg-[#0B1324] text-white flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#C6A15B] mb-3" />
        <h3 className="font-display text-2xl font-semibold">
          London & Greater London Coverage
        </h3>
        <p className="text-sm text-slate-300 max-w-md mt-2">
          Interactive map tiles could not load right now. {BUSINESS_CONTACT.officialName} operates
          across Central London, Knightsbridge, Kensington, Westminster, Hampstead, Chelsea, and
          Greenwich 24 hours a day.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[420px] relative">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={CENTRAL_LONDON}
        defaultZoom={11}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        {LONDON_COVERAGE_ZONES.map((zone) => (
          <ZoneMarker
            key={zone.id}
            zone={zone}
            isSelected={selectedZone?.id === zone.id}
            onSelect={onSelectZone}
          />
        ))}
      </GoogleMap>
    </div>
  );
};

export const LondonCoverageMap: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [selectedZone, setSelectedZone] = useState<CoverageZone | null>(
    LONDON_COVERAGE_ZONES[0]
  );

  return (
    <div className="border border-slate-200 bg-white rounded-sm overflow-hidden">
      <div className="bg-[#080B10] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-white border-b border-white/10">
        <div>
          <p className="text-xs font-mono text-[#C6A15B]">LONDON SERVICE COVERAGE MAP</p>
          <p className="text-sm font-medium">
            {BUSINESS_CONTACT.location} · {BUSINESS_CONTACT.availability}
          </p>
        </div>
        <span className="text-xs text-slate-400">
          Select any London borough marker for postcode coverage
        </span>
      </div>

      {apiKey ? (
        <APIProvider
          apiKey={apiKey}
          libraries={['marker']}
          language="en"
          region="GB"
        >
          <InteractiveLondonMapInner
            selectedZone={selectedZone}
            onSelectZone={setSelectedZone}
          />
        </APIProvider>
      ) : (
        <div className="w-full h-[420px] bg-[#0B1324] text-white flex flex-col items-center justify-center p-8 text-center">
          <MapPin className="w-8 h-8 text-[#C6A15B] mb-3" />
          <h3 className="font-display text-2xl font-semibold">
            {BUSINESS_CONTACT.location} Service Coverage
          </h3>
          <p className="text-sm text-slate-300 max-w-md mt-2">
            Google Maps API key is not configured in this environment. Select any borough card
            below to view our 24-hour London roofing coverage zones.
          </p>
        </div>
      )}

      {/* Interactive Coverage Zone Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-slate-200 border-t border-slate-200">
        {LONDON_COVERAGE_ZONES.map((zone) => {
          const active = selectedZone?.id === zone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setSelectedZone(zone)}
              className={`text-left p-4 transition-colors ${
                active ? 'bg-[#0B1324] text-white' : 'bg-white hover:bg-slate-50 text-[#0B1324]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{zone.name}</span>
                <span
                  className={`text-[11px] font-mono ${
                    active ? 'text-[#C6A15B]' : 'text-slate-500'
                  }`}
                >
                  {zone.postcodes}
                </span>
              </div>
              <p
                className={`text-xs mt-1 leading-snug ${
                  active ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {zone.focus}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
