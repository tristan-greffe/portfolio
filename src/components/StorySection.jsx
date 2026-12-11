import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { vuejs, reactjs, javascript, nodejs, feathersjs, mongodb, docker, k8s } from '../assets'
import { storyBlocks } from '../constants'
import { useLanguage, pickLang } from '../context/LanguageContext'

const TechStackVisual = () => (
  <div className='story-visual story-visual--stack'>
    <div className='story-visual__card'>
      <div className='story-visual__group'>
        <span className='story-visual__group-label'>Frontend</span>
        <div className='story-visual__icons'>
          <img src={vuejs} alt='Vue.js' title='Vue.js' />
          <img src={reactjs} alt='React' title='React' />
          <img src={javascript} alt='JavaScript' title='JavaScript' />
        </div>
      </div>
      <div className='story-visual__group'>
        <span className='story-visual__group-label'>Backend</span>
        <div className='story-visual__icons'>
          <img src={nodejs} alt='Node.js' title='Node.js' />
          <img src={feathersjs} alt='Feathers.js' title='Feathers.js' />
          <img src={mongodb} alt='MongoDB' title='MongoDB' />
        </div>
      </div>
      <div className='story-visual__group'>
        <span className='story-visual__group-label'>Cloud</span>
        <div className='story-visual__icons'>
          <img src={docker} alt='Docker' title='Docker' />
          <img src={k8s} alt='Kubernetes' title='Kubernetes' />
        </div>
      </div>
    </div>
  </div>
)

const StatsVisual = ({ locale }) => {
  const stats = locale === 'fr'
    ? [
      { value: '7+', label: 'ans d\'expérience' },
      { value: '5+', label: 'projets déployés' },
      { value: '10+', label: 'technologies' }
    ]
    : [
      { value: '7+', label: 'years of experience' },
      { value: '5+', label: 'projects shipped' },
      { value: '10+', label: 'technologies' }
    ]
  return (
    <div className='story-visual story-visual--stats'>
      {stats.map((s) => (
        <div key={s.label} className='story-visual__stat'>
          <span className='story-visual__stat-value'>{s.value}</span>
          <span className='story-visual__stat-label'>{s.label}</span>
        </div>
      ))}
    </div>
  )
}

const GEO_FORMATS = ['GeoJSON', 'GeoPackage', 'GeoParquet', 'MBTiles', 'PMTiles']
const GEO_SERVERS = ['Martin', 'TileServer', 'MapServer', 'MapCache']

const GeoArrow = ({ x }) => (
  <g className='geo-visual__arrow'>
    <line x1={x} y1='140' x2={x + 22} y2='140' />
    <polygon points={`${x + 28},140 ${x + 20},135 ${x + 20},145`} />
  </g>
)

const GeoStackVisual = ({ locale }) => {
  const labels = locale === 'fr'
    ? { formats: 'FORMATS', servers: 'SERVEURS', app: 'APP WEB' }
    : { formats: 'FORMATS', servers: 'SERVERS', app: 'WEB APP' }
  return (
    <div className='story-visual story-visual--geo'>
      <div className='story-visual__card'>
        <svg viewBox='0 0 440 250' role='img' aria-label='Formats → Martin, TileServer, MapServer, MapCache → MapLibre'>
          {/* Formats */}
          <text className='geo-visual__label' x='60' y='22'>{labels.formats}</text>
          {GEO_FORMATS.map((name, i) => (
            <g key={name}>
              <rect className='geo-visual__chip' x='10' y={40 + i * 42} width='100' height='32' rx='7' />
              <text className='geo-visual__chip-text' x='60' y={60 + i * 42}>{name}</text>
            </g>
          ))}

          <GeoArrow x={116} />

          {/* Servers */}
          <text className='geo-visual__label' x='205' y='22'>{labels.servers}</text>
          {GEO_SERVERS.map((name, i) => (
            <g key={name}>
              <rect className='geo-visual__server' x='152' y={61 + i * 42} width='106' height='32' rx='7' />
              <text className='geo-visual__server-text' x='205' y={81 + i * 42}>{name}</text>
            </g>
          ))}

          <GeoArrow x={264} />

          {/* Web app */}
          <text className='geo-visual__label' x='365' y='22'>{labels.app}</text>
          <rect className='geo-visual__browser' x='300' y='61' width='130' height='158' rx='9' />
          <line className='geo-visual__browser-bar' x1='300' y1='79' x2='430' y2='79' />
          <circle className='geo-visual__dot' cx='311' cy='70' r='3' />
          <circle className='geo-visual__dot' cx='321' cy='70' r='3' />
          <circle className='geo-visual__dot' cx='331' cy='70' r='3' />
          <rect className='geo-visual__map' x='306' y='85' width='118' height='106' rx='5' />
          <path className='geo-visual__land' d='M312 150 L332 118 L356 126 L372 104 L402 116 L418 146 L404 182 L366 186 L338 176 Z' />
          <path className='geo-visual__road' d='M310 172 Q340 140 364 150 T420 112' />
          <circle className='geo-visual__poi' cx='352' cy='140' r='4' />
          <circle className='geo-visual__poi' cx='392' cy='128' r='4' />
          <path className='geo-visual__pin' d='M378 160 c-7 0 -11 5 -11 10 c0 7 11 16 11 16 s11 -9 11 -16 c0 -5 -4 -10 -11 -10 z' />
          <circle className='geo-visual__pin-hole' cx='378' cy='170' r='3.5' />
          <text className='geo-visual__app-text' x='365' y='208'>MapLibre</text>
        </svg>
      </div>
    </div>
  )
}

const VISUALS = {
  techStack: TechStackVisual,
  geoStack: GeoStackVisual,
  stats: StatsVisual,
}

const StorySection = () => {
  const { locale } = useLanguage()

  return (
    <div className='story-section'>
      {storyBlocks.map((block, i) => {
        const { Icon } = block
        const Visual = VISUALS[block.visualType]
        return (
          <div key={i} className={`story-block ${block.reversed ? 'story-block--reversed' : ''}`}>
            <motion.div
              className='story-block__text'
              initial={{ opacity: 0, x: block.reversed ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <div className='story-block__icon-wrap'>
                <Icon size={18} />
              </div>
              <p className='story-block__label'>{pickLang(block.label, locale)}</p>
              <h2>
                {pickLang(block.title, locale)} <span>{pickLang(block.highlight, locale)}</span>
              </h2>
              <p className='story-block__desc'>{pickLang(block.description, locale)}</p>
              <Link to={block.linkTo} className='btn btn--outline'>
                {pickLang(block.linkText, locale)} <FiArrowRight size={14} />
              </Link>
            </motion.div>

            <motion.div
              className='story-block__visual'
              initial={{ opacity: 0, x: block.reversed ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <Visual locale={locale} />
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

export default StorySection
