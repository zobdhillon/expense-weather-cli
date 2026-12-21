
import { test } from "node:test";
import assert from "node:assert/strict";
import WeatherService from "../src/WeatherService.js";

test("fetches weather successfully", async () => {
    let calls = 0;

    const mockFetch = async () => {
        calls++;

        if (calls === 1) {
            return {
                ok: true,
                json: async () => ({
                    results: [{
                        name: "Lahore",
                        country: "Pakistan",
                        latitude: 31.5,
                        longitude: 74.3
                    }]
                })
            };
        }

        return {
            ok: true,
            json: async () => ({
                current: {
                    temperature_2m: 25,
                    relative_humidity_2m: 50,
                    wind_speed_10m: 10,
                    weather_code: 1
                }
            })
        };
    };

    const service = new WeatherService(mockFetch);
    const result = await service.getWeather("Lahore");

    assert.equal(result.city, "Lahore");
    assert.equal(result.temperature, 25);
});

test("rejects empty city names", async () => {
    const service = new WeatherService();

    await assert.rejects(
        service.getWeather(""),
        /valid city/
    );
});

test("handles cities not found", async () => {
    const mockFetch = async () => ({
        ok: true,
        json: async () => ({ results: [] })
    });

    const service = new WeatherService(mockFetch);

    await assert.rejects(
        service.getWeather("UnknownCity"),
        /City not found/
    );
});

test("handles network failures", async () => {
    const mockFetch = async () => {
        throw new TypeError("Failed to fetch");
    };

    const service = new WeatherService(mockFetch);

    await assert.rejects(
        service.getWeather("Lahore"),
        /Network error/
    );
});
