// Transparent keyword opportunity scoring engine for MicroSaaSHQ.
// Inputs: monthly search volume, keyword difficulty (0-100), CPC in USD.
// Build: g++ -std=c++20 -O2 -Wall -Wextra -pedantic keyword_opportunity.cpp -o keyword_opportunity
// Run:   ./keyword_opportunity 5400 8 2.40
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>

static double clamp(double value, double low, double high) {
    return std::max(low, std::min(value, high));
}
int main(int argc, char** argv) {
    if (argc != 4) { std::cerr << "Usage: keyword_opportunity <volume> <difficulty-0-100> <cpc-usd>\n"; return 2; }
    try {
        const double volume = std::stod(argv[1]);
        const double difficulty = std::stod(argv[2]);
        const double cpc = std::stod(argv[3]);
        if (volume < 0 || difficulty < 0 || difficulty > 100 || cpc < 0) {
            std::cerr << "Inputs must be non-negative; difficulty must be 0-100\n"; return 2;
        }
        const double demand = clamp(std::log1p(volume) / std::log1p(50000.0) * 100.0, 0, 100);
        const double accessibility = 100.0 - difficulty;
        const double commercialValue = clamp(cpc / 10.0 * 100.0, 0, 100);
        const double score = 0.35 * demand + 0.40 * accessibility + 0.25 * commercialValue;
        std::cout << std::fixed << std::setprecision(1)
                  << "Opportunity score: " << score << "/100"
                  << "\nDemand component: " << demand
                  << "\nLow-difficulty component: " << accessibility
                  << "\nCPC component: " << commercialValue << '\n';
        return 0;
    } catch (...) { std::cerr << "Could not parse numeric inputs\n"; return 2; }
}
