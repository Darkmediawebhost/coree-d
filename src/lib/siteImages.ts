import aboutFieldTeamImg from '../assets/images/about_field_team_1798107212959.jpg';
import controlRoomSocImg from '../assets/images/control_room_soc_1798107215357.jpg';
import industrialOilGasImg from '../assets/images/industrial_oil_gas_1798107216687.jpg';
import khobarHqOfficeImg from '../assets/images/khobar_hq_office_1798107215581.jpg';
import ospFiberTrenchImg from '../assets/images/osp_fiber_trench_1798107214425.jpg';
import qualitySafetyInspectionImg from '../assets/images/quality_safety_inspection_1798107216909.jpg';
import serviceComputeImg from '../assets/images/service_compute_1798106728737.jpg';
import serviceConnectImg from '../assets/images/service_connect_1798106728444.jpg';
import serviceSecureImg from '../assets/images/service_secure_1798106727153.jpg';
import type { ServiceId } from '../content';

export interface SiteImageAsset {
  src: string;
  alt: string;
}

export const SITE_IMAGES = {
  connect: {
    src: serviceConnectImg,
    alt: 'Precision blue fiber optic cable bundles and metallic optical patch connectors routed inside a dark graphite cable tray',
  },
  compute: {
    src: serviceComputeImg,
    alt: 'Symmetrical mission-critical data center white-space aisle with matte black server racks and glass cold aisle containment',
  },
  secure: {
    src: serviceSecureImg,
    alt: 'Matte black IP CCTV security camera and access control card reader mounted on dark anodized steel at dusk',
  },
  aboutTeam: {
    src: aboutFieldTeamImg,
    alt: 'Two digital infrastructure engineers in safety helmets inspecting structured blue fiber optic server racks inside a modern data facility',
  },
  socRoom: {
    src: controlRoomSocImg,
    alt: 'Contemporary security operations center command room with curved video wall and matte black operator consoles',
  },
  ospTrench: {
    src: ospFiberTrenchImg,
    alt: 'Aligned blue and dark-grey underground telecom HDPE conduits entering a clean concrete junction chamber at golden hour',
  },
  oilGas: {
    src: industrialOilGasImg,
    alt: 'Modern Gulf industrial energy facility at dusk with perimeter communications and security surveillance mast',
  },
  qualityInspection: {
    src: qualitySafetyInspectionImg,
    alt: 'Precision fiber optic fusion splicer and digital optical power meter beside blue patch cords and inspection test records',
  },
  khobarHq: {
    src: khobarHqOfficeImg,
    alt: 'Minimalist glass and dark anodized aluminum corporate tower facade and marble lobby in Al-Khobar, Saudi Arabia',
  },
} satisfies Record<string, SiteImageAsset>;

export const SERVICE_IMAGES: Record<ServiceId, SiteImageAsset> = {
  connect: SITE_IMAGES.connect,
  compute: SITE_IMAGES.compute,
  secure: SITE_IMAGES.secure,
};

export const SECTOR_IMAGES: Record<string, SiteImageAsset> = {
  'data-centers': SITE_IMAGES.compute,
  telecom: SITE_IMAGES.ospTrench,
  government: SITE_IMAGES.socRoom,
  'oil-gas': SITE_IMAGES.oilGas,
  commercial: SITE_IMAGES.connect,
  'critical-infra': SITE_IMAGES.secure,
};
