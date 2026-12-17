// Use maputnik to style https://maplibre.org/maputnik/
import mapStyle from "@/style.json";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Protocol } from "pmtiles";
import { useEffect, useRef, useState } from "react";
import {
	Map as MapLibre,
	MapRef,
	type MapStyle,
	type ViewState,
} from "react-map-gl/maplibre";

export default function Home() {
	const [viewState, setViewState] = useState<Partial<ViewState>>({
		longitude: 139.25332664050575,
		latitude: 36.40122352836117,
		zoom: 5,
	});

	const mapRef = useRef<MapRef>(null);
	useEffect(() => {
		const protocol = new Protocol();
		maplibregl.addProtocol("pmtiles", protocol.tile);
		return () => {
			maplibregl.removeProtocol("pmtiles");
		};
	}, []);

	return (
		<main className="w-full h-screen">
			<MapLibre
				{...viewState}
				onMove={(evt) => setViewState(evt.viewState)}
				mapLib={maplibregl}
				mapStyle={mapStyle as MapStyle}
				style={{ width: "100%", height: "100%" }}
				attributionControl={false}
				ref={mapRef}
				onLoad={() => {
					mapRef?.current?.addControl(
						new maplibregl.AttributionControl({
							compact: true,
							customAttribution: "asaf",
						}),
					);
				}}
			/>
		</main>
	);
}
