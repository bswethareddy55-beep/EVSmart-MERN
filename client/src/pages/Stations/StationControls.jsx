import React from 'react'
import styles from './stations.module.css'

const StationControls = ({
    search,
    setSearch,
    filter,
    setFilter,
    station,
    setStation,
    stationNames
}) => {
    const filters = ["All","Available","Charging","In Use"]
  return (
    <div className={styles.controls}>
        <input type="text" placeholder='Search Stations...' value={search} onChange={e => setSearch(e.target.value)} className={styles.searchBox} />
        <div className={styles.filters}>
            {
                filters.map(item => (
                    <button key={item} onClick={() => setFilter(item)} className={filter === item ? styles.activeFilter : ""}>{item}</button>
                ))
            }
        </div>
        <select value={station} onChange={e => setStation(e.target.value)} className={styles.stationSelect}>
            <option value="All Stations">All Stations</option>
            {
                stationNames.map(name => (
                    <option key={name} value={name}>{name}</option>
                ))
            }
        </select>
    </div>
  )
}

export default StationControls
