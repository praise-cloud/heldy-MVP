# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added

- Profile screen with health summary, blood type, allergies
- Stories section on profile (Health, Activity, Sleep, Stress)
- WhatsApp-style chat list with online indicators (green dot)
- Doctors near user section on home screen
- Wallet mini card on home screen
- Notification and Zen Bracelet buttons in header
- Chat screen with real-time messaging
- Glass morphism effects and brand colors throughout
- Navigation: Home, Documents, Chat, Profile tabs

- Real wallet system with balance, transactions, and add money modal
- Emergency alarm overlay system (triggered from floating button, not a page)
- Provider selection for emergency with location display
- Medical documents sent to selected providers during emergency
- Zen Health Bracelet coming soon page with features
- Chat system with healthcare providers
- Floating tab bar navigation with premium design
- Micro-animations and interactions throughout app
- Premium animated components (PulseButton, AnimatedCard, MicroCard, PremiumButton)
- Navigation links connected between all pages

### Changed

- Complete UI redesign inspired by WHOOP app
- Premium minimalistic dark theme (#050505 background)
- Red accent colors (#FF3B30)
- Floating tab bar replacing standard bottom tabs
- Emergency button integrated into floating bar
- Metric cards on home screen
- All screens updated with premium dark theme styling
- More animations and transitions

### Fixed

- TypeScript import path errors in components
- Navigation linking between screens

### Removed

---

## [0.1.0] - 2026-03-31

### Added

- React Native mobile app project using Expo
- Authentication (Login/SignUp screens)
- Document management (list, view details, upload)
- Healthcare providers management (list, add)
- Document sharing functionality
- Emergency contacts and 911 call feature
- Wallet/Subscription system with 3 plans (Free, Basic, Premium)
- Supabase integration for backend
- Navigation (Bottom tabs + Stack navigators)
- Database schema SQL file for Supabase

### Technology Stack

- React Native (Expo SDK 54)
- TypeScript
- React Navigation (Native Stack + Bottom Tabs)
- Supabase (Authentication + Database)
