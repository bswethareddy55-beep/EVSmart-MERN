
import React, { useEffect, useState } from 'react'
import DashboardStats from '../Dashboard/DashboardStats'
import styles from './stations.module.css'
import API from '../../api/axiosInstance'
import { IoLocationSharp } from "react-icons/io5";
import StationControls from './StationControls';
import StationCard from './StationCard';
import StationDetails from './StationDetails';

const Stations = () => {

    const [batteries, setBatteries] = useState([]);
    const [station, setStation] = useState("All Stations");
    const [search, setSearch] = useState("")
    const [filter, setFilter] = useState("All")
    const [selectedStation, setSelectedStation] = useState(null)

    // Fetch batteries from MongoDB
    const getBatteries = async () => {
        try {
            const res = await API.get("/batteries")
            setBatteries(res.data)
        } catch (error) {
            console.log("Error fetching batteries:", error)
        }
    }

    useEffect(() => {
        getBatteries()

        const interval = setInterval(() => {
            getBatteries()
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    const stationNames = [
        ...new Set(
            batteries.map(item => item.stationName).filter(Boolean)
        )
    ]

    const stationData = stationNames.map(name => {

        const stationBatteries = batteries.filter(
            item => item?.stationName === name
        )

        const total = stationBatteries.length

        const available = stationBatteries.filter(
            item => item.status?.toLowerCase() === "available"
        ).length

        const charging = stationBatteries.filter(
            item => item.status?.toLowerCase() === "charging"
        ).length

        const inUse = stationBatteries.filter(
            item => item.status?.toLowerCase() === "in use"
        ).length

        return {
            name,
            address: stationBatteries[0]?.stationAddress || name,
            batteries: stationBatteries,
            total,
            available,
            charging,
            inUse
        }
    })

    // Search and filter stations
    const filteredStations = stationData.filter(item => {

        const matchesSearch = item.name
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesStation =
            station === "All Stations" || item.name === station

        const matchesFilter =
            filter === "All" ||
            item.batteries.some(
                battery =>
                    battery.status?.toLowerCase() === filter.toLowerCase()
            )

        return matchesSearch && matchesStation && matchesFilter
    })

    // Dashboard statistics
    const statsBatteries =
        station === "All Stations"
            ? batteries
            : batteries.filter(item => item.stationName === station)

    const total = statsBatteries.length

    const available = statsBatteries.filter(
        item => item.status?.toLowerCase() === "available"
    ).length

    const charging = statsBatteries.filter(
        item => item.status?.toLowerCase() === "charging"
    ).length

    const inUse = statsBatteries.filter(
        item => item.status?.toLowerCase() === "in use"
    ).length

    return (
        <div className={styles.container}>

            <div className={styles.main}>

                <div className={styles.heroContent}>
                    <IoLocationSharp className={styles.locationIcon} />

                    <div>
                        <h1><span>EV</span>Smart Stations</h1>
                        <p>
                            Find nearby battery swapping stations and check availability
                        </p>
                    </div>
                </div>

                <DashboardStats
                    total={total}
                    available={available}
                    charging={charging}
                    inUse={inUse}
                />

            </div>

            <StationControls
                search={search}
                setSearch={setSearch}
                filter={filter}
                setFilter={setFilter}
                station={station}
                setStation={setStation}
                stationNames={stationNames}
            />

            <div className={styles.stationList}>

                {
                    filteredStations.length > 0 ? (

                        filteredStations.map(item => (

                            <StationCard
                                key={item.name}
                                item={item}
                                onViewDetails={() => setSelectedStation(item)}
                            />

                        ))

                    ) : (

                        <p className={styles.noResult}>
                            No stations found
                        </p>

                    )
                }

            </div>

            {
                selectedStation && (

                    <StationDetails
                        station={selectedStation}
                        onClose={() => setSelectedStation(null)}
                    />

                )
            }

        </div>
    )
}

export default Stations
