from flask import Blueprint, jsonify, request
from extensions import db
from models import Listing

api = Blueprint("api", __name__, url_prefix="/api")

@api.get("/health")
def health():
    return jsonify({"ok": True})

@api.get("/search")
def search():
    data = request.get_json(silent=True) or {}
    address = data.get("address")
    return jsonify({"ok": True, "address": address})



@api.get("/listings")
def get_listings():
    listings = Listing.query.limit(50).all()
    return jsonify([l.to_dict() for l in listings])

@api.post("/listings")
def create_listing():
    data = request.get_json(force=True)
    listing = Listing(address=data["address"], city=data["city"], price=int(data["price"]))
    db.session.add(listing)
    db.session.commit()
    return jsonify(listing.to_dict()), 201
