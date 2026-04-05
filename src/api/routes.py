"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from api.models import Appointment, Service
from api.models import Favorite, Product, Order
from datetime import datetime

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200

@api.route('/users', methods=['GET'])
def get_users():
    users = User.query.all()
    return jsonify([user.serialize() for user in users]), 200

@api.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()

    user_exists = User.query.filter_by(email=data['email']).first()
    if user_exists:
        return jsonify({"msg": "The email is already registered"})

    new_user = User(
        name=data['name'],
        email=data['email'],
        password=data['password'],
        is_active=data.get('is_active', True),
        is_admin=data.get('is_admin', False)
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify(new_user.serialize()), 201

@api.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if data is None:
        return jsonify({"msg": "Cuerpo de la peticion vacio"}), 400

    email = data.get("email", None)
    password = data.get("password", None)
    
    user = User.query.filter_by(email=email, password=password).first()
    if user is None:
        return jsonify({"msg": "Email o contraseña incorrectos"}), 401

    access_token = create_access_token(identity=str(user.id))
    return jsonify({ "token": access_token, "user": user.serialize() }), 200

@api.route('/appointments', methods=['POST'])
@jwt_required()
def create_appointment():
    current_user_id = get_jwt_identity()
    data = request.get_json()

    # Validación básica
    if not data.get("service_id") or not data.get("date"):
        return jsonify({"msg": "Faltan datos"}), 400

    new_appointment = Appointment(
        user_id=current_user_id,
        service_id=data['service_id'],
        date=data['date'],
        time=data['time'],
        status="pending",
        description=data.get('description', "")
    )
    
    db.session.add(new_appointment)
    db.session.commit()
    return jsonify(new_appointment.serialize()), 201

@api.route('/my-appointments', methods=['GET'])
@jwt_required()
def get_my_appointments():
    current_user_id = get_jwt_identity()
    appointments = Appointment.query.filter_by(user_id=current_user_id).all()
    return jsonify([appo.serialize() for appo in appointments]), 200

@api.route('/services', methods=['GET'])
def get_services():
    services = Service.query.all()
    return jsonify([s.serialize() for s in services]), 200

@api.route('/products', methods=['GET'])
def get_products():
    from api.models import Product
    products = Product.query.all()
    return jsonify([p.serialize() for p in products]), 200

@api.route('/favorites', methods=['GET'])
@jwt_required()
def get_user_favorites():
    current_user_id = get_jwt_identity()
    favorites = Favorite.query.filter_by(user_id=current_user_id).all()
    # Retornamos la info del producto dentro del favorito
    return jsonify([fav.serialize() for fav in favorites]), 200

@api.route('/favorite/<int:product_id>', methods=['POST'])
@jwt_required()
def add_favorite(product_id):
    current_user_id = get_jwt_identity()
    
    # Verificar si ya existe para no duplicar
    exists = Favorite.query.filter_by(user_id=current_user_id, product_id=product_id).first()
    if exists:
        return jsonify({"msg": "Ya está en tus favoritos"}), 400

    new_fav = Favorite(user_id=current_user_id, product_id=product_id)
    db.session.add(new_fav)
    db.session.commit()
    return jsonify(new_fav.serialize()), 201

@api.route('/favorite/<int:fav_id>', methods=['DELETE'])
@jwt_required()
def delete_favorite(fav_id):
    current_user_id = get_jwt_identity()
    favorite = Favorite.query.filter_by(id=fav_id, user_id=current_user_id).first()
    
    if not favorite:
        return jsonify({"msg": "Favorito no encontrado"}), 404

    db.session.delete(favorite)
    db.session.commit()
    return jsonify({"msg": "Eliminado de favoritos"}), 200

@api.route('/orders', methods=['POST'])
@jwt_required()
def create_order():
    current_user_id = get_jwt_identity()
    data = request.get_json()

    # Validamos que el producto exista para obtener el precio
    product = Product.query.get(data.get('product_id'))
    if not product:
        return jsonify({"msg": "Producto no encontrado"}), 404

    new_order = Order(
        user_id=current_user_id,
        product_id=data['product_id'],
        date=datetime.now().strftime("%Y-%m-%d"),
        time=datetime.now().strftime("%H:%M"),
        status="paid", # O "pending" si esperas confirmación de PayPal
        total_price=product.price, # Tomamos el precio directo del modelo Product
        paypal_payment_id=data.get('paypal_id') # ID que viene de la respuesta de PayPal en el front
    )

    db.session.add(new_order)
    db.session.commit()
    return jsonify(new_order.serialize()), 201

@api.route('/my-orders', methods=['GET'])
@jwt_required()
def get_my_orders():
    current_user_id = get_jwt_identity()
    orders = Order.query.filter_by(user_id=current_user_id).all()
    return jsonify([order.serialize() for order in orders]), 200